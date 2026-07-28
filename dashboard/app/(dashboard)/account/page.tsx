'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Crown, Shield } from 'lucide-react';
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
    <div style={{ padding: '32px 40px', maxWidth: 700, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 4px' }}>Account</h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: 0 }}>Your profile and settings</p>
      </div>

      <div className="glass-panel" style={{ padding: 32, textAlign: 'center', marginBottom: 16 }}>
        <div style={{
          width: 72, height: 72, borderRadius: '50%', margin: '0 auto 16px',
          background: user?.avatar
            ? `url(${getDiscordAvatarUrl(user.id, user.avatar)}) center/cover`
            : 'rgba(255,255,255,0.1)',
        }} />

        <h2 style={{ fontSize: 20, fontWeight: 600, margin: '0 0 4px' }}>
          {user?.username || 'Loading...'}
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: '0 0 20px' }}>
          {user?.id}
        </p>

        <button onClick={handleLogout} className="btn-ghost" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
          <Shield size={16} />
          Sign Out
        </button>
      </div>

      <div className="glass-panel" style={{ padding: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
          <Crown size={18} style={{ color: '#ffab00' }} />
          <h3 style={{ fontSize: 16, fontWeight: 500, margin: 0 }}>Premium</h3>
        </div>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, margin: 0 }}>
          Free tier &mdash; upgrade to access custom branding, advanced analytics, and more.
        </p>
      </div>
    </div>
  );
}
