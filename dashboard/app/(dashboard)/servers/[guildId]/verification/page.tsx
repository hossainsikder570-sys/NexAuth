'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Shield, Save } from 'lucide-react';
import { isAuthenticated } from '../../../../../lib/auth';

export default function VerificationSettingsPage() {
  const params = useParams();
  const router = useRouter();
  const guildId = params.guildId as string;

  const [enabled, setEnabled] = useState(false);
  const [method, setMethod] = useState('button');
  const [roleId, setRoleId] = useState('');
  const [timeout, setTimeout_] = useState(10);
  const [autoKick, setAutoKick] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) router.push('/login');
  }, [router]);

  return (
    <div style={{ padding: '32px 40px', maxWidth: 900, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 4px' }}>Verification Settings</h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: 0 }}>Configure how members verify in {guildId}</p>
      </div>

      <div className="glass-panel" style={{ padding: 24, marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div>
            <div style={{ fontWeight: 500, marginBottom: 4 }}>Enable Verification</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>Toggle the verification system on or off</div>
          </div>
          <button
            onClick={() => setEnabled(!enabled)}
            style={{
              width: 44, height: 24, borderRadius: 12, border: 'none', cursor: 'pointer',
              background: enabled ? '#00c853' : 'rgba(255,255,255,0.15)',
              position: 'relative', transition: 'background 0.2s'
            }}
          >
            <div style={{
              width: 20, height: 20, borderRadius: '50%', background: '#fff',
              position: 'absolute', top: 2, left: enabled ? 22 : 2,
              transition: 'left 0.2s'
            }} />
          </button>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: 24, marginBottom: 16 }}>
        <label style={{ display: 'block', fontWeight: 500, marginBottom: 8 }}>Verification Method</label>
        <select
          value={method}
          onChange={e => setMethod(e.target.value)}
          className="glass-select"
          style={{ width: '100%', marginBottom: 16 }}
        >
          <option value="button">Button Click</option>
          <option value="captchaText">Text Captcha</option>
          <option value="math">Math Captcha</option>
          <option value="word">Word Unscramble</option>
          <option value="multiStep">Multi-Step</option>
        </select>

        <label style={{ display: 'block', fontWeight: 500, marginBottom: 8 }}>Verified Role ID</label>
        <input
          value={roleId}
          onChange={e => setRoleId(e.target.value)}
          className="glass-input"
          style={{ width: '100%', marginBottom: 16 }}
          placeholder="Enter role ID..."
        />

        <label style={{ display: 'block', fontWeight: 500, marginBottom: 8 }}>Timeout (minutes)</label>
        <input
          type="number"
          value={timeout}
          onChange={e => setTimeout_(parseInt(e.target.value) || 10)}
          className="glass-input"
          style={{ width: '100%', marginBottom: 16 }}
          min={1}
          max={60}
        />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontWeight: 500 }}>Auto-Kick on Failure</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>Kick members who fail verification</div>
          </div>
          <button
            onClick={() => setAutoKick(!autoKick)}
            style={{
              width: 44, height: 24, borderRadius: 12, border: 'none', cursor: 'pointer',
              background: autoKick ? '#ff1744' : 'rgba(255,255,255,0.15)',
              position: 'relative', transition: 'background 0.2s'
            }}
          >
            <div style={{
              width: 20, height: 20, borderRadius: '50%', background: '#fff',
              position: 'absolute', top: 2, left: autoKick ? 22 : 2,
              transition: 'left 0.2s'
            }} />
          </button>
        </div>
      </div>

      <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 24px' }}>
        <Save size={18} />
        Save Settings
      </button>
    </div>
  );
}
