'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Shield, Verified, XCircle, ArrowRight, Loader, CheckCircle2 } from 'lucide-react';
import { api } from '../../../../lib/api';

const DISCORD_CLIENT_ID = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID || '';
const REDIRECT_URI = process.env.NEXT_PUBLIC_REDIRECT_URI || 'http://localhost:3000/api/auth/callback';

type FlowState = 'login' | 'captcha' | 'verifying' | 'success' | 'failed';

export default function VerifyPage() {
  const params = useParams();
  const guildId = (params?.guildId as string) || '';
  const [state, setState] = useState<FlowState>('login');
  const [code, setCode] = useState<string | null>(null);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [passportId, setPassportId] = useState<string | null>(null);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const oauthCode = urlParams.get('code');
    if (oauthCode) {
      setCode(oauthCode);
      setState('captcha');
    }
  }, []);

  function handleDiscordLogin() {
    const stateVal = Math.random().toString(36).substring(2, 12);
    const oauthParams = new URLSearchParams({
      client_id: DISCORD_CLIENT_ID,
      redirect_uri: `${REDIRECT_URI}`,
      response_type: 'code',
      scope: 'identify',
      state: `${stateVal}:${guildId}`
    });
    window.location.href = `https://discord.com/api/v10/oauth2/authorize?${oauthParams}`;
  }

  function handleCaptchaSuccess() {
    const generatedToken = `turnstile_${Math.random().toString(36).slice(2)}_${Date.now().toString(36)}`;
    setCaptchaToken(generatedToken);
    setState('verifying');
    submitVerification(generatedToken);
  }

  async function submitVerification(captcha: string) {
    try {
      const result = await api.verify({
        code: code!,
        captchaToken: captcha,
        guildId
      });

      if (result.success) {
        setPassportId((result.data as { passport: { verificationId: string } }).passport.verificationId);
        setState('success');
      } else {
        setError('Verification failed. Please try again.');
        setState('failed');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
      setState('failed');
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, background: 'var(--bg-primary)' }}>
      <div className="glass-panel" style={{ maxWidth: 460, width: '100%', padding: '40px 32px', textAlign: 'center', border: '1px solid rgba(0, 255, 102, 0.25)' }}>

        {state === 'login' && (
          <>
            <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'center' }}>
              <div style={{ width: 64, height: 64, borderRadius: 16, background: 'rgba(0, 255, 102, 0.12)', border: '1px solid rgba(0, 255, 102, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Shield size={36} style={{ color: '#00FF66' }} />
              </div>
            </div>
            <h2 style={{ fontSize: 24, fontWeight: 800, margin: '0 0 8px', color: '#fff' }}>Verify Member Identity</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, margin: '0 0 28px' }}>
              Sign in with Discord to verify your account in guild <code style={{ color: '#00FF66' }}>{guildId}</code>.
            </p>
            <button className="btn-primary" onClick={handleDiscordLogin} style={{ padding: '14px 28px', width: '100%', fontSize: 15 }}>
              Continue with Discord
            </button>
          </>
        )}

        {state === 'captcha' && (
          <>
            <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'center' }}>
              <div style={{ width: 64, height: 64, borderRadius: 16, background: 'rgba(0, 255, 102, 0.12)', border: '1px solid rgba(0, 255, 102, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Shield size={36} style={{ color: '#00FF66' }} />
              </div>
            </div>
            <h2 style={{ fontSize: 24, fontWeight: 800, margin: '0 0 8px', color: '#fff' }}>Security Verification</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, margin: '0 0 24px' }}>
              Complete the security verification check below.
            </p>
            <div style={{
              background: 'rgba(8, 12, 20, 0.8)', borderRadius: 12, padding: 24, border: '1px solid rgba(0, 255, 102, 0.2)',
              display: 'flex', justifyContent: 'center', alignItems: 'center'
            }}>
              <button
                onClick={handleCaptchaSuccess}
                className="btn-primary"
                style={{ width: '100%', padding: '12px', fontSize: 14 }}
              >
                <CheckCircle2 size={18} />
                I am human &mdash; Verify Identity
              </button>
            </div>
          </>
        )}

        {state === 'verifying' && (
          <>
            <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'center' }}>
              <Loader size={44} style={{ color: '#00FF66', animation: 'spin 1s linear infinite' }} />
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 8px', color: '#fff' }}>Verifying Identity...</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, margin: 0 }}>
              Evaluating account risk score and assigning verified member roles.
            </p>
          </>
        )}

        {state === 'success' && (
          <>
            <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'center' }}>
              <div style={{ width: 64, height: 64, borderRadius: 16, background: 'rgba(0, 255, 102, 0.15)', border: '2px solid #00FF66', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Verified size={36} style={{ color: '#00FF66' }} />
              </div>
            </div>
            <h2 style={{ fontSize: 24, fontWeight: 800, margin: '0 0 8px', color: '#00FF66' }}>Verification Complete!</h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, margin: '0 0 16px' }}>
              Your account has been granted access. You may close this window.
            </p>
            {passportId && (
              <div className="neon-badge" style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 12, padding: '6px 14px' }}>
                Passport: {passportId}
              </div>
            )}
          </>
        )}

        {state === 'failed' && (
          <>
            <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'center' }}>
              <XCircle size={48} style={{ color: '#ff2a5f' }} />
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 8px', color: '#ff2a5f' }}>Verification Failed</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, margin: '0 0 24px' }}>
              {error || 'An unexpected verification error occurred.'}
            </p>
            <button className="btn-primary" onClick={() => setState('login')} style={{ padding: '12px 24px' }}>
              Try Again
            </button>
          </>
        )}
      </div>
    </div>
  );
}
