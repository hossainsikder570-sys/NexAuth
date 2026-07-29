'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Shield, Save, CheckCircle2, Sparkles, Loader } from 'lucide-react';
import { isAuthenticated } from '../../../../../lib/auth';
import { api } from '../../../../../lib/api';

export default function VerificationSettingsPage() {
  const params = useParams();
  const router = useRouter();
  const guildId = (params?.guildId as string) || '';

  const [enabled, setEnabled] = useState(true);
  const [method, setMethod] = useState('button');
  const [roleId, setRoleId] = useState('');
  const [timeout, setTimeout_] = useState(10);
  const [autoKick, setAutoKick] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    async function loadGuildSettings() {
      try {
        const res = await api.getGuild(guildId);
        if (res.success && res.data) {
          const settings = (res.data as any).settings;
          if (settings) {
            setEnabled(settings.verificationEnabled ?? true);
            setMethod(settings.verificationMethod || 'button');
            setRoleId(settings.verifiedRoleId || '');
            setTimeout_(settings.timeoutMinutes || 10);
            setAutoKick(settings.autoKick ?? false);
          }
        }
      } catch {}
    }

    loadGuildSettings();
  }, [guildId, router]);

  async function handleSave() {
    setSaving(true);
    setError(null);
    try {
      await api.updateGuildSettings(guildId, {
        verificationEnabled: enabled,
        verificationMethod: method,
        verifiedRoleId: roleId,
        timeoutMinutes: timeout,
        autoKick
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err: any) {
      setError(err.message || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ padding: '36px 44px', maxWidth: 950, margin: '0 auto' }}>
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <Sparkles size={16} style={{ color: '#00FF66' }} />
          <span style={{ fontSize: 12, fontWeight: 700, color: '#00FF66', letterSpacing: '1px', textTransform: 'uppercase' }}>
            Security Gateway Rules
          </span>
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 800, margin: '0 0 6px', color: '#fff' }}>
          Verification Settings
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, margin: 0 }}>
          Configure verification challenge algorithms, automated role granting, and timeout policies for <code style={{ color: '#00FF66' }}>{guildId}</code>.
        </p>
      </div>

      {saved && (
        <div className="neon-badge" style={{ padding: '12px 20px', fontSize: 14, width: '100%', marginBottom: 24, justifyContent: 'center' }}>
          <CheckCircle2 size={16} />
          Verification Gate Configuration Saved Successfully!
        </div>
      )}

      {error && (
        <div style={{ padding: '12px 20px', fontSize: 14, width: '100%', marginBottom: 24, background: 'rgba(255,42,95,0.15)', border: '1px solid rgba(255,42,95,0.4)', borderRadius: 10, color: '#ff2a5f' }}>
          {error}
        </div>
      )}

      {/* Main Toggle Box */}
      <div className="glass-panel" style={{ padding: 28, marginBottom: 24, border: '1px solid rgba(0, 255, 102, 0.2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, color: '#fff', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Shield size={18} style={{ color: '#00FF66' }} />
              Enable Verification System
            </div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
              Require new server joins to complete verification before accessing public channels.
            </div>
          </div>
          <button
            onClick={() => setEnabled(!enabled)}
            style={{
              width: 52, height: 28, borderRadius: 14, border: 'none', cursor: 'pointer',
              background: enabled ? '#00FF66' : 'rgba(255,255,255,0.15)',
              position: 'relative', transition: 'background 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: enabled ? '0 0 15px rgba(0, 255, 102, 0.4)' : 'none'
            }}
            aria-label="Toggle Verification"
          >
            <div style={{
              width: 22, height: 22, borderRadius: '50%', background: '#080c14',
              position: 'absolute', top: 3, left: enabled ? 27 : 3,
              transition: 'left 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
            }} />
          </button>
        </div>
      </div>

      {/* Settings Form */}
      <div className="glass-panel" style={{ padding: 32, marginBottom: 28, border: '1px solid rgba(0, 255, 102, 0.2)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: 14, color: '#fff', marginBottom: 8 }}>
              Verification Method
            </label>
            <select
              value={method}
              onChange={e => setMethod(e.target.value)}
              className="glass-select"
              style={{ width: '100%' }}
            >
              <option value="button">Single Click (Button)</option>
              <option value="captchaText">Visual Alphanumeric Captcha</option>
              <option value="math">Math Problem Solver</option>
              <option value="word">Word Unscramble</option>
              <option value="multiStep">Multi-Step OAuth2 Identity Check</option>
            </select>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 6, display: 'block' }}>
              Determines the interactive challenge shown on the portal.
            </span>
          </div>

          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: 14, color: '#fff', marginBottom: 8 }}>
              Verified Member Role ID
            </label>
            <input
              value={roleId}
              onChange={e => setRoleId(e.target.value)}
              className="glass-input"
              style={{ width: '100%', fontFamily: '"JetBrains Mono", monospace' }}
              placeholder="e.g. 109283746592837461"
            />
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 6, display: 'block' }}>
              Discord Role ID granted upon successful verification.
            </span>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 28 }}>
          <div>
            <label style={{ display: 'block', fontWeight: 600, fontSize: 14, color: '#fff', marginBottom: 8 }}>
              Timeout Window (Minutes)
            </label>
            <input
              type="number"
              value={timeout}
              onChange={e => setTimeout_(parseInt(e.target.value) || 10)}
              className="glass-input"
              style={{ width: '100%', fontFamily: '"JetBrains Mono", monospace' }}
              min={1}
              max={60}
            />
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 6, display: 'block' }}>
              Maximum time allowed for a user to complete verification.
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', background: 'rgba(0,0,0,0.3)', borderRadius: 12, border: '1px solid rgba(255,255,255,0.06)' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 14, color: '#fff' }}>Auto-Kick on Failure</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>Kick members if timeout expires</div>
            </div>
            <button
              onClick={() => setAutoKick(!autoKick)}
              style={{
                width: 46, height: 24, borderRadius: 12, border: 'none', cursor: 'pointer',
                background: autoKick ? '#ff2a5f' : 'rgba(255,255,255,0.15)',
                position: 'relative', transition: 'background 0.2s'
              }}
              aria-label="Toggle Auto Kick"
            >
              <div style={{
                width: 18, height: 18, borderRadius: '50%', background: '#fff',
                position: 'absolute', top: 3, left: autoKick ? 25 : 3,
                transition: 'left 0.2s'
              }} />
            </button>
          </div>
        </div>

        <button onClick={handleSave} disabled={saving} className="btn-primary" style={{ padding: '12px 28px', fontSize: 14 }}>
          {saving ? <Loader size={18} style={{ animation: 'spin 1s linear infinite' }} /> : <Save size={18} />}
          Save Gate Settings
        </button>
      </div>
    </div>
  );
}
