'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Shield, Verified, XCircle, ArrowRight, Loader } from 'lucide-react';
import { api } from '../../../../lib/api';

const DISCORD_CLIENT_ID = process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID || '';
const REDIRECT_URI = process.env.NEXT_PUBLIC_REDIRECT_URI || 'http://localhost:3000/api/auth/callback';

type FlowState = 'login' | 'captcha' | 'verifying' | 'success' | 'failed';

export default function VerifyPage() {
  const params = useParams();
  const guildId = params.guildId as string;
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
    const params = new URLSearchParams({
      client_id: DISCORD_CLIENT_ID,
      redirect_uri: `${REDIRECT_URI}?guildId=${guildId}`,
      response_type: 'code',
      scope: 'identify'
    });
    window.location.href = `https://discord.com/api/oauth2/authorize?${params}`;
  }

  function handleCaptchaSuccess(token: string) {
    setCaptchaToken(token);
    setState('verifying');
    submitVerification(token);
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
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div className="glass-panel" style={{ maxWidth: 440, width: '100%', padding: '40px 32px', textAlign: 'center' }}>

        {state === 'login' && (
          <>
            <div style={{ marginBottom: 20 }}>
              <Shield size={44} style={{ color: '#00c853' }} />
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 600, margin: '0 0 8px' }}>Verify Your Identity</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, margin: '0 0 28px' }}>
              Sign in with Discord to start verification.
            </p>
            <button className="btn-primary" onClick={handleDiscordLogin} style={{ padding: '14px 28px', width: '100%' }}>
              Continue with Discord
            </button>
          </>
        )}

        {state === 'captcha' && (
          <>
            <div style={{ marginBottom: 20 }}>
              <Shield size={44} style={{ color: '#ffab00' }} />
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 600, margin: '0 0 8px' }}>Prove You&apos;re Human</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, margin: '0 0 20px' }}>
              Complete the captcha to continue.
            </p>
            <div style={{
              background: 'rgba(255,255,255,0.05)', borderRadius: 8, padding: 32,
              display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 120
            }}>
              <div style={{ position: 'relative', width: 300, height: 80, background: 'rgba(255,255,255,0.03)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10, color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>
                  <input
                    type="checkbox"
                    onChange={() => handleCaptchaSuccess('test-captcha-pass')}
                    style={{ accentColor: '#00c853' }}
                  />
                  I am human
                </label>
              </div>
            </div>
          </>
        )}

        {state === 'verifying' && (
          <>
            <div style={{ marginBottom: 20 }}>
              <Loader size={44} style={{ color: '#00c853', animation: 'spin 1s linear infinite' }} />
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 600, margin: '0 0 8px' }}>Verifying...</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, margin: 0 }}>
              Please wait while we process your verification.
            </p>
            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
          </>
        )}

        {state === 'success' && (
          <>
            <div style={{ marginBottom: 20 }}>
              <Verified size={44} style={{ color: '#00e676' }} />
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 600, margin: '0 0 8px', color: '#00e676' }}>Verification Successful!</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, margin: '0 0 8px' }}>
              Your identity has been verified.
            </p>
            {passportId && (
              <p style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: 12, color: 'rgba(255,255,255,0.4)', margin: 0 }}>
                Passport: {passportId}
              </p>
            )}
          </>
        )}

        {state === 'failed' && (
          <>
            <div style={{ marginBottom: 20 }}>
              <XCircle size={44} style={{ color: '#ff1744' }} />
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 600, margin: '0 0 8px', color: '#ff1744' }}>Verification Failed</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, margin: '0 0 20px' }}>
              {error || 'Please try again.'}
            </p>
            <button className="btn-primary" onClick={() => setState('login')} style={{ padding: '10px 24px' }}>
              Try Again
            </button>
          </>
        )}
      </div>
    </div>
  );
}
