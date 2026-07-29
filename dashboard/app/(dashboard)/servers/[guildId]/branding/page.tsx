'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Palette, Save, Crown, Globe, Sparkles, CheckCircle2 } from 'lucide-react';
import { isAuthenticated } from '../../../../../lib/auth';

export default function BrandingPage() {
  const params = useParams();
  const router = useRouter();
  const guildId = (params?.guildId as string) || '';
  const [logoUrl, setLogoUrl] = useState('');
  const [customDomain, setCustomDomain] = useState('verify.yourdomain.com');
  const [accentColor, setAccentColor] = useState('#00FF66');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) router.push('/login');
  }, [router]);

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div style={{ padding: '36px 44px', maxWidth: 1000, margin: '0 auto' }}>
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <Sparkles size={16} style={{ color: '#00FF66' }} />
          <span style={{ fontSize: 12, fontWeight: 700, color: '#00FF66', letterSpacing: '1px', textTransform: 'uppercase' }}>
            Portal Theme Customization
          </span>
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 800, margin: '0 0 6px', color: '#fff' }}>
          Custom Portal Branding
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, margin: 0 }}>
          Customize your server verification portal logo, primary color accents, and domain branding for <code style={{ color: '#00FF66' }}>{guildId}</code>.
        </p>
      </div>

      {saved && (
        <div className="neon-badge" style={{ padding: '12px 20px', fontSize: 14, width: '100%', marginBottom: 24, justifyContent: 'center' }}>
          <CheckCircle2 size={16} />
          Branding Customizations Published Successfully!
        </div>
      )}

      {/* Logo Customizer */}
      <div className="glass-panel" style={{ padding: 32, marginBottom: 24, border: '1px solid rgba(0, 255, 102, 0.2)' }}>
        <h3 style={{ fontSize: 17, fontWeight: 700, margin: '0 0 8px', color: '#fff' }}>
          Portal Logo & Banner
        </h3>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, marginBottom: 20 }}>
          Provide an image URL for your community&apos;s custom logo to render at the top of member verification pages.
        </p>

        <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <div style={{
            width: 76, height: 76, borderRadius: 16, background: 'rgba(0, 255, 102, 0.08)',
            border: '2px dashed rgba(0, 255, 102, 0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
          }}>
            <Palette size={28} style={{ color: '#00FF66' }} />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 8 }}>
              Logo Image URL (HTTPS)
            </label>
            <input
              type="text"
              placeholder="https://cdn.yourdomain.com/logo.png"
              className="glass-input"
              style={{ width: '100%', fontFamily: '"JetBrains Mono", monospace' }}
              value={logoUrl}
              onChange={e => setLogoUrl(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Custom Domain & Accent Color */}
      <div className="glass-panel" style={{ padding: 32, marginBottom: 28, border: '1px solid rgba(0, 255, 102, 0.2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Globe size={20} style={{ color: '#ffb703' }} />
            <h3 style={{ fontSize: 17, fontWeight: 700, margin: 0, color: '#fff' }}>
              Custom Portal Domain
            </h3>
          </div>
          <span className="neon-badge">
            <Crown size={12} />
            PRO UNLOCKED
          </span>
        </div>

        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, marginBottom: 20 }}>
          Direct member verification traffic through your custom CNAME record (e.g. <code>verify.yourcommunity.com</code>).
        </p>

        <div style={{ marginBottom: 24 }}>
          <input
            className="glass-input"
            style={{ width: '100%', fontFamily: '"JetBrains Mono", monospace' }}
            value={customDomain}
            onChange={e => setCustomDomain(e.target.value)}
          />
        </div>

        <div style={{ marginBottom: 8 }}>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 8 }}>
            Portal Accent Color Theme
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <input
              type="color"
              className="glass-input"
              style={{ width: 60, height: 42, padding: 4, cursor: 'pointer' }}
              value={accentColor}
              onChange={e => setAccentColor(e.target.value)}
            />
            <span style={{ fontSize: 14, color: '#00FF66', fontFamily: '"JetBrains Mono", monospace', fontWeight: 600 }}>
              {accentColor.toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      <button onClick={handleSave} className="btn-primary" style={{ padding: '12px 28px', fontSize: 14 }}>
        <Save size={18} />
        Publish Branding Changes
      </button>
    </div>
  );
}
