'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Activity, Search, Sparkles, CheckCircle2, XCircle, Clock, RefreshCw } from 'lucide-react';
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
  const guildId = (params?.guildId as string) || '';
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    async function fetchLogs() {
      setLoading(true);
      try {
        const token = localStorage.getItem('nexauth_token');
        const response = await fetch(`/api/guild/${guildId}/logs?limit=100`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const json = await response.json();
        if (json.success) setLogs(json.data.logs || []);
      } catch {}
      setLoading(false);
    }

    if (guildId) fetchLogs();
  }, [guildId, router]);

  const filtered = filter
    ? logs.filter(l => l.type.toLowerCase().includes(filter.toLowerCase()) || l.userId.includes(filter) || l.status.toLowerCase().includes(filter.toLowerCase()))
    : logs;

  return (
    <div style={{ padding: '36px 44px', maxWidth: 1100, margin: '0 auto' }}>
      <div className="neo-card" style={{ padding: '32px 36px', marginBottom: 32, background: '#121F16', borderColor: '#A3E635' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <Sparkles size={16} style={{ color: '#A3E635' }} />
          <span className="neo-badge">
            AUDIT TRAIL
          </span>
        </div>
        <h1 className="serif-heading" style={{ fontSize: 32, fontWeight: 800, margin: '0 0 6px', color: '#F4F8F5' }}>
          Verification Logs & Events
        </h1>
        <p style={{ color: '#94A89A', fontSize: 15, margin: 0, fontWeight: 500 }}>
          Searchable security timeline of member verification attempts, IP risk triggers, and status logs.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="neo-card" style={{ padding: 18, marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Search size={18} style={{ color: '#A3E635' }} />
          <input
            className="neo-input"
            style={{ flex: 1, border: 'none', background: 'transparent', padding: '6px 0', fontSize: 14, boxShadow: 'none' }}
            placeholder="Search logs by event type, Discord user ID, or status..."
            value={filter}
            onChange={e => setFilter(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 80, color: '#A3E635' }}>
          <RefreshCw size={36} style={{ animation: 'spin 1.5s linear infinite', marginBottom: 12 }} />
          <div style={{ fontSize: 14, fontWeight: 800 }}>FETCHING AUDIT LOGS...</div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="neo-card" style={{ padding: '64px 24px', textAlign: 'center' }}>
          <Activity size={48} style={{ color: '#A3E635', marginBottom: 16 }} />
          <h3 className="serif-heading" style={{ color: '#F4F8F5', margin: '0 0 8px', fontSize: 20, fontWeight: 800 }}>
            No Log Entries Found
          </h3>
          <p style={{ color: '#94A89A', margin: 0, fontSize: 14, fontWeight: 500 }}>
            New verification events will appear here automatically when users authenticate.
          </p>
        </div>
      ) : (
        <div className="neo-card" style={{ overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ color: '#94A89A', fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.8px', borderBottom: '2px solid #1E3524', background: '#0A0E0B' }}>
                <th style={{ textAlign: 'left', padding: '14px 18px' }}>Event Type</th>
                <th style={{ textAlign: 'left', padding: '14px 18px' }}>User ID</th>
                <th style={{ textAlign: 'left', padding: '14px 18px' }}>Method</th>
                <th style={{ textAlign: 'left', padding: '14px 18px' }}>Outcome</th>
                <th style={{ textAlign: 'right', padding: '14px 18px' }}>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(log => {
                const isSuccess = log.status.toLowerCase() === 'success' || log.status.toLowerCase() === 'completed';
                const isFailed = log.status.toLowerCase() === 'failed';
                return (
                  <tr key={log.id} style={{ fontSize: 14, borderBottom: '1px solid #1E3524' }}>
                    <td style={{ padding: '16px 18px', fontFamily: '"JetBrains Mono", monospace', fontSize: 13, color: '#A3E635', fontWeight: 800 }}>
                      {log.type}
                    </td>
                    <td style={{ padding: '16px 18px', fontFamily: '"JetBrains Mono", monospace', fontSize: 13, color: '#F4F8F5' }}>
                      {log.userId}
                    </td>
                    <td style={{ padding: '16px 18px', fontSize: 13, color: '#94A89A', fontWeight: 600 }}>
                      {log.method || 'OAuth2'}
                    </td>
                    <td style={{ padding: '16px 18px' }}>
                      {isSuccess ? (
                        <span className="neo-badge">
                          <CheckCircle2 size={12} /> SUCCESS
                        </span>
                      ) : (
                        <span className="neo-badge" style={{ background: '#FF4D4D', color: '#FFFFFF' }}>
                          <XCircle size={12} /> FAILED
                        </span>
                      )}
                    </td>
                    <td style={{ padding: '16px 18px', textAlign: 'right', fontSize: 12, color: '#94A89A', fontFamily: '"JetBrains Mono", monospace' }}>
                      {new Date(log.createdAt).toLocaleString()}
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
