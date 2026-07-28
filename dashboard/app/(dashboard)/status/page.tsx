'use client';

import { useEffect, useState } from 'react';
import { Shield, Server, Activity, Database, HardDrive } from 'lucide-react';

interface ShardInfo {
  id: number;
  guilds: number;
  ping: number;
  uptime: number;
  memory: number;
}

export default function StatusPage() {
  const [shards] = useState<ShardInfo[]>([
    { id: 0, guilds: 0, ping: 0, uptime: 0, memory: 0 }
  ]);

  const [apiHealth, setApiHealth] = useState<'checking' | 'healthy' | 'down'>('checking');

  useEffect(() => {
    async function checkHealth() {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/health`);
        const data = await response.json();
        setApiHealth(data.success ? 'healthy' : 'down');
      } catch {
        setApiHealth('down');
      }
    }

    checkHealth();
    const interval = setInterval(checkHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: '32px 40px', maxWidth: 1000, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 4px' }}>Status</h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: 0 }}>System health and performance</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
        <div className="glass-panel" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <Server size={16} style={{ color: apiHealth === 'healthy' ? '#00e676' : apiHealth === 'down' ? '#ff1744' : '#ffab00' }} />
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>API</span>
          </div>
          <div style={{ fontWeight: 600, fontSize: 16, textTransform: 'capitalize' }}>
            {apiHealth === 'healthy' ? 'Operational' : apiHealth === 'down' ? 'Down' : 'Checking...'}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <Database size={16} style={{ color: '#00c853' }} />
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>Database</span>
          </div>
          <div style={{ fontWeight: 600 }}>Operational</div>
        </div>

        <div className="glass-panel" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <HardDrive size={16} style={{ color: '#00c853' }} />
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>Bot</span>
          </div>
          <div style={{ fontWeight: 600 }}>{shards.length} Shards</div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: 24 }}>
        <h3 style={{ fontSize: 16, fontWeight: 500, margin: '0 0 16px' }}>Shards</h3>

        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, textTransform: 'uppercase' }}>
              <th style={{ textAlign: 'left', padding: '8px 12px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Shard</th>
              <th style={{ textAlign: 'left', padding: '8px 12px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Guilds</th>
              <th style={{ textAlign: 'left', padding: '8px 12px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Ping</th>
              <th style={{ textAlign: 'left', padding: '8px 12px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Uptime</th>
              <th style={{ textAlign: 'right', padding: '8px 12px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Memory</th>
            </tr>
          </thead>
          <tbody>
            {shards.map(shard => (
              <tr key={shard.id} style={{ fontSize: 14, borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <td style={{ padding: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#00e676' }} />
                    #{shard.id}
                  </div>
                </td>
                <td style={{ padding: '12px' }}>{shard.guilds}</td>
                <td style={{ padding: '12px' }}>{shard.ping}ms</td>
                <td style={{ padding: '12px' }}>{Math.floor(shard.uptime / 3600)}h</td>
                <td style={{ padding: '12px', textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontSize: 12 }}>
                  {(shard.memory / 1024 / 1024).toFixed(1)} MB
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
