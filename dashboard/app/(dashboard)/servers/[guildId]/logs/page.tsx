'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Activity, Search } from 'lucide-react';
import { isAuthenticated } from '../../../../../lib/auth';

interface LogEntry {
  id: string;
  type: string;
  userId: string;
  method: string | null;
  status: string;
  createdAt: string;
}

export default function LogsPage() {
  const params = useParams();
  const router = useRouter();
  const guildId = params.guildId as string;
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    async function fetchLogs() {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/logs?guildId=${guildId}&limit=100`);
        const json = await response.json();
        if (json.success) setLogs(json.data.logs || []);
      } catch {}
      setLoading(false);
    }

    fetchLogs();
  }, [guildId, router]);

  const filtered = filter
    ? logs.filter(l => l.type.includes(filter) || l.userId.includes(filter) || l.status.includes(filter))
    : logs;

  return (
    <div style={{ padding: '32px 40px', maxWidth: 1000, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 4px' }}>Verification Logs</h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: 0 }}>Browse verification events and activity</p>
      </div>

      <div className="glass-panel" style={{ padding: 16, marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Search size={16} style={{ color: 'rgba(255,255,255,0.3)' }} />
          <input
            className="glass-input"
            style={{ flex: 1, border: 'none', background: 'transparent', padding: '8px 0' }}
            placeholder="Filter by type, user ID, or status..."
            value={filter}
            onChange={e => setFilter(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <p style={{ color: 'rgba(255,255,255,0.4)', textAlign: 'center', padding: 40 }}>Loading logs...</p>
      ) : filtered.length === 0 ? (
        <div className="glass-panel" style={{ padding: '48px 24px', textAlign: 'center' }}>
          <p style={{ color: 'rgba(255,255,255,0.4)', margin: 0 }}>No logs found.</p>
        </div>
      ) : (
        <div className="glass-panel" style={{ overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ color: 'rgba(255,255,255,0.3)', fontSize: 11, textTransform: 'uppercase' }}>
                <th style={{ textAlign: 'left', padding: '10px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Type</th>
                <th style={{ textAlign: 'left', padding: '10px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>User</th>
                <th style={{ textAlign: 'left', padding: '10px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Method</th>
                <th style={{ textAlign: 'left', padding: '10px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Status</th>
                <th style={{ textAlign: 'right', padding: '10px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(log => {
                const statusColor = log.status === 'success' ? '#00e676' : log.status === 'failed' ? '#ff1744' : '#ffab00';
                return (
                  <tr key={log.id} style={{ fontSize: 13, borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <td style={{ padding: '10px 16px', fontFamily: '"JetBrains Mono", monospace', fontSize: 11 }}>{log.type}</td>
                    <td style={{ padding: '10px 16px', fontFamily: '"JetBrains Mono", monospace', fontSize: 11 }}>{log.userId}</td>
                    <td style={{ padding: '10px 16px' }}>{log.method || '-'}</td>
                    <td style={{ padding: '10px 16px' }}>
                      <span style={{ color: statusColor }}>{log.status}</span>
                    </td>
                    <td style={{ padding: '10px 16px', textAlign: 'right', fontSize: 11, color: 'rgba(255,255,255,0.4)' }}>
                      {new Date(log.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
