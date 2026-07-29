'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { BarChart3, TrendingUp, CheckCircle2, XCircle, Clock, Sparkles } from 'lucide-react';
import { isAuthenticated } from '../../../../../lib/auth';

export default function AnalyticsPage() {
  const params = useParams();
  const router = useRouter();
  const guildId = (params?.guildId as string) || '';
  const [stats, setStats] = useState<{
    totalVerifications: number;
    failedVerifications: number;
    successRate: number;
    daily: { date: string; total: number; success: number; failed: number }[];
  } | null>(null);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    async function fetchStats() {
      try {
        const token = localStorage.getItem('nexauth_token');
        const response = await fetch(`/api/guild/${guildId}/statistics`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const json = await response.json();
        if (json.success) setStats(json.data);
      } catch {}
    }

    if (guildId) fetchStats();
  }, [guildId, router]);

  return (
    <div style={{ padding: '36px 44px', maxWidth: 1100, margin: '0 auto' }}>
      <div className="neo-card" style={{ padding: '32px 36px', marginBottom: 32, background: '#121F16', borderColor: '#A3E635' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <Sparkles size={16} style={{ color: '#A3E635' }} />
          <span className="neo-badge">
            LIVE METRICS
          </span>
        </div>
        <h1 className="serif-heading" style={{ fontSize: 32, fontWeight: 800, margin: '0 0 6px', color: '#F4F8F5' }}>
          Verification Analytics
        </h1>
        <p style={{ color: '#94A89A', fontSize: 15, margin: 0, fontWeight: 500 }}>
          Realtime telemetry, member verification velocity, and authentication success rates.
        </p>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20, marginBottom: 36 }}>
        <div className="neo-card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <CheckCircle2 size={18} style={{ color: '#A3E635' }} />
            <span style={{ color: '#94A89A', fontSize: 13, fontWeight: 700, textTransform: 'uppercase' }}>Verified Users</span>
          </div>
          <div className="serif-heading" style={{ fontSize: 36, fontWeight: 800, color: '#A3E635' }}>
            {stats?.totalVerifications || 0}
          </div>
        </div>

        <div className="neo-card" style={{ padding: 24, borderColor: '#FF4D4D' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <XCircle size={18} style={{ color: '#FF4D4D' }} />
            <span style={{ color: '#94A89A', fontSize: 13, fontWeight: 700, textTransform: 'uppercase' }}>Failed Attempts</span>
          </div>
          <div className="serif-heading" style={{ fontSize: 36, fontWeight: 800, color: '#FF4D4D' }}>
            {stats?.failedVerifications || 0}
          </div>
        </div>

        <div className="neo-card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <TrendingUp size={18} style={{ color: '#A3E635' }} />
            <span style={{ color: '#94A89A', fontSize: 13, fontWeight: 700, textTransform: 'uppercase' }}>Success Rate</span>
          </div>
          <div className="serif-heading" style={{ fontSize: 36, fontWeight: 800, color: '#A3E635' }}>
            {stats?.successRate?.toFixed(1) || '100'}%
          </div>
        </div>

        <div className="neo-card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
            <Clock size={18} style={{ color: '#FFD700' }} />
            <span style={{ color: '#94A89A', fontSize: 13, fontWeight: 700, textTransform: 'uppercase' }}>Daily Avg</span>
          </div>
          <div className="serif-heading" style={{ fontSize: 36, fontWeight: 800, color: '#F4F8F5' }}>
            {stats?.daily?.length ? Math.round(stats.daily.reduce((a, d) => a + d.total, 0) / stats.daily.length) : 0}
          </div>
        </div>
      </div>

      {/* Bar Chart Panel */}
      <div className="neo-card" style={{ padding: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <h3 className="serif-heading" style={{ fontSize: 22, fontWeight: 800, margin: 0, color: '#F4F8F5', display: 'flex', alignItems: 'center', gap: 10 }}>
            <BarChart3 size={20} style={{ color: '#A3E635' }} />
            Daily Verification Volume
          </h3>
          <span className="neo-badge">
            14 DAY TIMELINE
          </span>
        </div>

        {stats?.daily && stats.daily.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {stats.daily.slice(-14).map(day => {
              const max = Math.max(...stats.daily.map(d => d.total), 1);
              const width = (day.total / max) * 100;
              return (
                <div key={day.date} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                  <span style={{ fontSize: 13, color: '#94A89A', minWidth: 90, fontFamily: '"JetBrains Mono", monospace', fontWeight: 600 }}>
                    {day.date.slice(5)}
                  </span>
                  <div style={{ flex: 1, height: 28, background: '#0A0E0B', borderRadius: 8, overflow: 'hidden', position: 'relative', border: '2px solid #1E3524' }}>
                    <div style={{
                      width: `${Math.max(width, 2)}%`, height: '100%', background: '#A3E635',
                      borderRadius: 6, transition: 'width 0.6s ease'
                    }} />
                  </div>
                  <span style={{ fontSize: 13, color: '#A3E635', minWidth: 40, textAlign: 'right', fontFamily: '"JetBrains Mono", monospace', fontWeight: 800 }}>
                    {day.total}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 0', color: '#94A89A', fontSize: 15, fontWeight: 500 }}>
            No telemetry logs recorded yet for this server. Verified users will appear here automatically.
          </div>
        )}
      </div>
    </div>
  );
}
