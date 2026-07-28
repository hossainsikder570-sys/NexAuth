'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Webhook, Plus } from 'lucide-react';
import { isAuthenticated } from '../../../../../lib/auth';

export default function WebhooksPage() {
  const params = useParams();
  const router = useRouter();
  const guildId = params.guildId as string;

  useEffect(() => {
    if (!isAuthenticated()) router.push('/login');
  }, [router]);

  return (
    <div style={{ padding: '32px 40px', maxWidth: 900, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 4px' }}>Webhooks</h1>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: 0 }}>Receive real-time verification events</p>
        </div>
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', fontSize: 13 }}>
          <Plus size={16} />
          Add Webhook
        </button>
      </div>

      <div className="glass-panel" style={{ padding: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
          <Webhook size={40} style={{ color: 'rgba(255,255,255,0.1)', marginBottom: 16 }} />
          <p style={{ color: 'rgba(255,255,255,0.4)', margin: '0 0 4px', fontSize: 14 }}>No webhooks configured</p>
          <p style={{ color: 'rgba(255,255,255,0.3)', margin: 0, fontSize: 12 }}>
            Configure webhooks to receive real-time verification events.
          </p>
        </div>
      </div>
    </div>
  );
}
