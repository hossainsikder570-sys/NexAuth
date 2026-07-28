'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { BarChart3, TrendingUp, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { isAuthenticated } from '../../../../../lib/auth';

export default function AnalyticsPage() {
  const params = useParams();
  const router = useRouter();
  const guildId = params.guildId as string;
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
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/statistics?guildId=${guildId}`);
        const json = await response.json();
        if (json.success) setStats(json.data);
      } catch {}
    }

    fetchStats();
  }, [guildId, router]);

  return (
    <div style={{ padding: '32px 40px', maxWidth: 1000, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 4px' }}>Analytics</h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: 0 }}>Verification statistics and trends</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        <div className="glass-panel" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <CheckCircle2 size={16} style={{ color: '#00e676' }} />
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>Verified</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>{stats?.totalVerifications || 0}</div>
        </div>
        <div className="glass-panel" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <XCircle size={16} style={{ color: '#ff1744' }} />
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>Failed</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>{stats?.failedVerifications || 0}</div>
        </div>
        <div className="glass-panel" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <TrendingUp size={16} style={{ color: '#00e676' }} />
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>Success Rate</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>{stats?.successRate?.toFixed(1) || '0'}%</div>
        </div>
        <div className="glass-panel" style={{ padding: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Clock size={16} style={{ color: '#ffab00' }} />
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>Daily Avg</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>
            {stats?.daily?.length ? Math.round(stats.daily.reduce((a, d) => a + d.total, 0) / stats.daily.length) : 0}
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: 24 }}>
        <h3 style={{ fontSize: 16, fontWeight: 500, margin: '0 0 16px' }}>Daily Verifications</h3>

        {stats?.daily && stats.daily.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {stats.daily.slice(-14).map(day => {
              const max = Math.max(...stats.daily.map(d => d.total), 1);
              const width = (day.total / max) * 100;
              return (
                <div key={day.date} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', minWidth: 80, fontFamily: '"JetBrains Mono", monospace' }}>
                    {day.date.slice(5)}
                  </span>
                  <div style={{ flex: 1, height: 24, background: 'rgba(255,255,255,0.05)', borderRadius: 4, overflow: 'hidden', position: 'relative' }}>
                    <div style={{
                      width: `${width}%`, height: '100%', background: 'linear-gradient(90deg, #00c853, #00e676)',
                      borderRadius: 4, transition: 'width 0.5s ease'
                    }} />
                  </div>
                  <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', minWidth: 30, textAlign: 'right', fontFamily: '"JetBrains Mono", monospace' }}>
                    {day.total}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: 0, textAlign: 'center', padding: '20px 0' }}>
            No verification data available yet.
          </p>
        )}
      </div>
    </div>
  );
}
