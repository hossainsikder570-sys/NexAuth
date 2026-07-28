'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Palette, Save, Crown, Globe } from 'lucide-react';
import { isAuthenticated } from '../../../../../lib/auth';

export default function BrandingPage() {
  const params = useParams();
  const router = useRouter();
  const guildId = params.guildId as string;

  useEffect(() => {
    if (!isAuthenticated()) router.push('/login');
  }, [router]);

  return (
    <div style={{ padding: '32px 40px', maxWidth: 900, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 4px' }}>Branding</h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: 0 }}>Customize your server&apos;s verification page</p>
      </div>

      <div className="glass-panel" style={{ padding: 24, marginBottom: 16 }}>
        <h3 style={{ fontSize: 15, fontWeight: 500, margin: '0 0 8px' }}>Custom Logo</h3>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginBottom: 16 }}>Upload a logo to display on your verification page.</p>
        <div style={{
          width: 80, height: 80, borderRadius: 12, background: 'rgba(255,255,255,0.05)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer'
        }}>
          <Palette size={24} style={{ color: 'rgba(255,255,255,0.3)' }} />
        </div>
      </div>

      <div className="glass-panel" style={{ padding: 24, marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <Globe size={18} style={{ color: '#ffab00' }} />
          <h3 style={{ fontSize: 15, fontWeight: 500, margin: 0 }}>Custom Domain</h3>
          <Crown size={14} style={{ color: '#ffab00' }} />
        </div>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginBottom: 12 }}>
          Premium feature. Use your own domain for the verification page.
        </p>
        <input className="glass-input" style={{ width: '100%' }} placeholder="verify.yourdomain.com" disabled />
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11, marginTop: 6 }}>Upgrade to Premium to enable custom domains.</p>
      </div>

      <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <Save size={16} />
        Save Changes
      </button>
    </div>
  );
}
