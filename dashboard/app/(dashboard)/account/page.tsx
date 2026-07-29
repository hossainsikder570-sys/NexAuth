'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Crown, Shield, Key, CheckCircle2, Sparkles, LogOut } from 'lucide-react';
import { isAuthenticated, getDiscordAvatarUrl } from '../../../lib/auth';

interface DiscordUser {
  id: string;
  username: string;
  discriminator: string;
  avatar: string | null;
}

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState<DiscordUser | null>(null);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    async function fetchUser() {
      const token = localStorage.getItem('nexauth_token');
      try {
        const response = await fetch('https://discord.com/api/users/@me', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await response.json();
        setUser(data);
      } catch {
        router.push('/login');
      }
    }

    fetchUser();
  }, [router]);

  function handleLogout() {
    localStorage.removeItem('nexauth_token');
    router.push('/');
  }

  return (
    <div style={{ padding: '36px 44px', maxWidth: 800, margin: '0 auto' }}>
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <Sparkles size={16} style={{ color: '#00FF66' }} />
          <span style={{ fontSize: 12, fontWeight: 700, color: '#00FF66', letterSpacing: '1px', textTransform: 'uppercase' }}>
            User Settings & Profile
          </span>
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 800, margin: '0 0 6px', color: '#fff' }}>
          Account Center
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, margin: 0 }}>
          Manage your Discord integration profile, active sessions, and subscription tier.
        </p>
      </div>

      {/* User Card */}
      <div className="glass-panel" style={{
        padding: '36px 32px', textAlign: 'center', marginBottom: 24, position: 'relative', overflow: 'hidden',
        background: 'radial-gradient(circle at 50% 0%, rgba(0, 255, 102, 0.12), rgba(12, 17, 28, 0.75))',
        border: '1px solid rgba(0, 255, 102, 0.25)'
      }}>
        <div style={{
          width: 84, height: 84, borderRadius: '50%', margin: '0 auto 18px',
          background: user?.avatar
            ? `url(${getDiscordAvatarUrl(user.id, user.avatar)}) center/cover`
            : 'rgba(0, 255, 102, 0.15)',
          border: '3px solid #00FF66',
          boxShadow: '0 0 25px rgba(0, 255, 102, 0.4)'
        }} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 4 }}>
          <h2 style={{ fontSize: 22, fontWeight: 800, margin: 0, color: '#fff' }}>
            {user?.username || 'Authenticated Administrator'}
          </h2>
          <span className="neon-badge">
            <CheckCircle2 size={12} />
            VERIFIED
          </span>
        </div>

        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13, margin: '0 0 24px', fontFamily: '"JetBrains Mono", monospace' }}>
          Discord ID: {user?.id}
        </p>

        <button onClick={handleLogout} className="btn-ghost" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
          <LogOut size={16} />
          Sign Out of Account
        </button>
      </div>

      {/* Tier Card */}
      <div className="glass-panel" style={{ padding: 28, border: '1px solid rgba(0, 255, 102, 0.2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'rgba(255, 183, 3, 0.12)', border: '1px solid rgba(255, 183, 3, 0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Crown size={20} style={{ color: '#ffb703' }} />
            </div>
            <h3 style={{ fontSize: 17, fontWeight: 700, margin: 0, color: '#fff' }}>
              Subscription Tier
            </h3>
          </div>
          <span className="neon-badge">PRO PLAN</span>
        </div>
        <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 14, margin: 0, lineHeight: 1.6 }}>
          Your account is enabled with full access to custom branding, API keys, Webhooks, unlimited verifications, and realtime security logging.
        </p>
      </div>
    </div>
  );
}
