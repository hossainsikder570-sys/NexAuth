'use client';

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Key, Plus } from 'lucide-react';
import { isAuthenticated } from '../../../../../lib/auth';

export default function ApiKeysPage() {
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
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 4px' }}>API Keys</h1>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: 0 }}>Manage API access for {guildId}</p>
        </div>
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 16px', fontSize: 13 }}>
          <Plus size={16} />
          Create Key
        </button>
      </div>

      <div className="glass-panel" style={{ padding: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
          <Key size={40} style={{ color: 'rgba(255,255,255,0.1)', marginBottom: 16 }} />
          <p style={{ color: 'rgba(255,255,255,0.4)', margin: '0 0 4px', fontSize: 14 }}>No API keys created yet</p>
          <p style={{ color: 'rgba(255,255,255,0.3)', margin: 0, fontSize: 12 }}>
            Create an API key to access the NexAuth API programmatically.
          </p>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 20, padding: '10px 20px' }}>
            <Plus size={16} />
            Create Your First Key
          </button>
        </div>
      </div>
    </div>
  );
}
