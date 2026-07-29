'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { FileText, Eye, Save, Sparkles, CheckCircle2, Loader } from 'lucide-react';
import { isAuthenticated } from '../../../../../lib/auth';
import { api } from '../../../../../lib/api';

export default function EmbedBuilderPage() {
  const params = useParams();
  const router = useRouter();
  const guildId = (params?.guildId as string) || '';
  const [title, setTitle] = useState('Server Verification Gateway');
  const [description, setDescription] = useState('Welcome! To gain access to public channels, please click the button below to verify your identity.');
  const [color, setColor] = useState('#00FF66');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    async function loadEmbedSettings() {
      try {
        const res = await api.getGuild(guildId);
        if (res.success && res.data) {
          const settings = (res.data as any).settings;
          if (settings) {
            if (settings.embedTitle) setTitle(settings.embedTitle);
            if (settings.embedDescription) setDescription(settings.embedDescription);
            if (settings.embedColor) setColor(settings.embedColor);
          }
        }
      } catch {}
    }

    loadEmbedSettings();
  }, [guildId, router]);

  async function handleSave() {
    setSaving(true);
    setError(null);
    try {
      await api.updateGuildSettings(guildId, {
        embedTitle: title,
        embedDescription: description,
        embedColor: color
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err: any) {
      setError(err.message || 'Failed to save embed settings');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div style={{ padding: '36px 44px', maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <Sparkles size={16} style={{ color: '#00FF66' }} />
          <span style={{ fontSize: 12, fontWeight: 700, color: '#00FF66', letterSpacing: '1px', textTransform: 'uppercase' }}>
            Visual Message Customizer
          </span>
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 800, margin: '0 0 6px', color: '#fff' }}>
          Embed Message Builder
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, margin: 0 }}>
          Design and customize the Discord verification embed message sent to your welcome channel.
        </p>
      </div>

      {saved && (
        <div className="neon-badge" style={{ padding: '12px 20px', fontSize: 14, width: '100%', marginBottom: 24, justifyContent: 'center' }}>
          <CheckCircle2 size={16} />
          Discord Embed Preset Saved Successfully!
        </div>
      )}

      {error && (
        <div style={{ padding: '12px 20px', fontSize: 14, width: '100%', marginBottom: 24, background: 'rgba(255,42,95,0.15)', border: '1px solid rgba(255,42,95,0.4)', borderRadius: 10, color: '#ff2a5f' }}>
          {error}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        {/* Editor Side */}
        <div className="glass-panel" style={{ padding: 32, border: '1px solid rgba(0, 255, 102, 0.2)' }}>
          <h3 style={{ fontSize: 17, fontWeight: 700, margin: '0 0 20px', color: '#fff', display: 'flex', alignItems: 'center', gap: 8 }}>
            <FileText size={18} style={{ color: '#00FF66' }} />
            Embed Content Editor
          </h3>

          <div style={{ marginBottom: 18 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 8 }}>
              Embed Title
            </label>
            <input
              className="glass-input"
              style={{ width: '100%' }}
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: 18 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 8 }}>
              Embed Description
            </label>
            <textarea
              className="glass-input"
              style={{ width: '100%', minHeight: 110, resize: 'vertical' }}
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          <div style={{ marginBottom: 24 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#fff', marginBottom: 8 }}>
              Sidebar Stripe Color
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <input
                type="color"
                className="glass-input"
                style={{ width: 60, height: 42, padding: 4, cursor: 'pointer' }}
                value={color}
                onChange={e => setColor(e.target.value)}
              />
              <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', fontFamily: '"JetBrains Mono", monospace' }}>
                {color.toUpperCase()}
              </span>
            </div>
          </div>

          <button onClick={handleSave} disabled={saving} className="btn-primary" style={{ width: '100%', padding: '12px', fontSize: 14 }}>
            {saving ? <Loader size={18} style={{ animation: 'spin 1s linear infinite' }} /> : <Save size={18} />}
            Save & Publish Embed
          </button>
        </div>

        {/* Live Preview Side */}
        <div className="glass-panel" style={{ padding: 32, border: '1px solid rgba(0, 255, 102, 0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
            <Eye size={18} style={{ color: '#00FF66' }} />
            <h3 style={{ fontSize: 17, fontWeight: 700, margin: 0, color: '#fff' }}>
              Discord UI Preview
            </h3>
          </div>

          <div style={{
            background: '#2b2d31', borderRadius: 10, padding: 20,
            borderLeft: `4px solid ${color}`, boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
          }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: '#fff', marginBottom: 8 }}>
              {title || 'Verification Gate'}
            </div>
            <div style={{ color: '#dbdee1', fontSize: 13, lineHeight: 1.5, marginBottom: 16 }}>
              {description || 'Click the button below to verify your membership.'}
            </div>

            <button className="btn-primary" style={{ padding: '8px 16px', fontSize: 12 }}>
              <CheckCircle2 size={14} />
              Verify Membership
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
