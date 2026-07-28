'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { FileText, Eye, Save } from 'lucide-react';
import { isAuthenticated } from '../../../../../lib/auth';

export default function EmbedBuilderPage() {
  const params = useParams();
  const router = useRouter();
  const guildId = params.guildId as string;
  const [title, setTitle] = useState('Verification Required');
  const [description, setDescription] = useState('Click the button below to verify your identity.');
  const [color, setColor] = useState('#00c853');

  useEffect(() => {
    if (!isAuthenticated()) router.push('/login');
  }, [router]);

  return (
    <div style={{ padding: '32px 40px', maxWidth: 1000, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 4px' }}>Embed Builder</h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: 0 }}>Design the verification embed message</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        <div className="glass-panel" style={{ padding: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 500, margin: '0 0 16px' }}>Editor</h3>

          <label style={{ display: 'block', fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 6 }}>Title</label>
          <input className="glass-input" style={{ width: '100%', marginBottom: 16 }}
            value={title} onChange={e => setTitle(e.target.value)} />

          <label style={{ display: 'block', fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 6 }}>Description</label>
          <textarea className="glass-input" style={{ width: '100%', minHeight: 80, marginBottom: 16, resize: 'vertical' }}
            value={description} onChange={e => setDescription(e.target.value)} />

          <label style={{ display: 'block', fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 6 }}>Color</label>
          <input type="color" className="glass-input" style={{ width: '100%', marginBottom: 16, height: 40 }}
            value={color} onChange={e => setColor(e.target.value)} />

          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6, width: '100%', justifyContent: 'center', padding: '10px' }}>
            <Save size={16} />
            Save Embed
          </button>
        </div>

        <div className="glass-panel" style={{ padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 16 }}>
            <Eye size={16} style={{ color: 'rgba(255,255,255,0.5)' }} />
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>Preview</span>
          </div>

          <div style={{
            background: 'rgba(0,0,0,0.3)', borderRadius: 8, padding: 16,
            borderLeft: `4px solid ${color}`
          }}>
            <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 8 }}>{title || ' '}</div>
            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>{description || ' '}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
