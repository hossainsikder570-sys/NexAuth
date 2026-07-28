'use client';

import { Shield, ArrowRight, Server, Verified, BadgeCheck } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { getDiscordLoginUrl, isAuthenticated } from '../../lib/auth';

export default function HomePage() {
  const router = useRouter();
  const authed = isAuthenticated();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
      <div className="glass-panel" style={{ maxWidth: 520, width: '100%', padding: '48px 40px', textAlign: 'center' }}>
        <div style={{ marginBottom: 24 }}>
          <Shield size={48} style={{ color: '#00c853' }} />
        </div>

        <h1 style={{ fontSize: 36, fontWeight: 700, margin: '0 0 8px' }}>
          <span className="text-gradient">NexAuth</span>
        </h1>

        <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: 16, margin: '0 0 32px', lineHeight: 1.6 }}>
          Enterprise-grade verification and identity management for your Discord community.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'rgba(0, 200, 83, 0.08)', borderRadius: 8 }}>
            <Verified size={20} style={{ color: '#00c853', flexShrink: 0 }} />
            <span style={{ fontSize: 14, color: 'rgba(255, 255, 255, 0.8)' }}>Multi-method verification (button, captcha, OAuth)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'rgba(0, 200, 83, 0.08)', borderRadius: 8 }}>
            <BadgeCheck size={20} style={{ color: '#00c853', flexShrink: 0 }} />
            <span style={{ fontSize: 14, color: 'rgba(255, 255, 255, 0.8)' }}>Cross-server passport system with risk analysis</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'rgba(0, 200, 83, 0.08)', borderRadius: 8 }}>
            <Server size={20} style={{ color: '#00c853', flexShrink: 0 }} />
            <span style={{ fontSize: 14, color: 'rgba(255, 255, 255, 0.8)' }}>Real-time dashboard with analytics and logging</span>
          </div>
        </div>

        {authed ? (
          <button className="btn-primary" onClick={() => router.push('/servers')} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            Dashboard
            <ArrowRight size={18} />
          </button>
        ) : (
          <a href={getDiscordLoginUrl()}>
            <button className="btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              Login with Discord
              <ArrowRight size={18} />
            </button>
          </a>
        )}
      </div>

      <p style={{ marginTop: 24, fontSize: 13, color: 'rgba(255, 255, 255, 0.3)' }}>
        NexAuth &mdash; Verification &amp; Identity Platform
      </p>
    </div>
  );
}
