'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Shield, Users, Verified, Activity, BarChart3, Key, Webhook } from 'lucide-react';
import { isAuthenticated } from '../../../../lib/auth';

interface GuildData {
  id: string;
  settings: Record<string, unknown> | null;
  _count: {
    passports: number;
    verificationLogs: number;
    apiKeys: number;
    webhookConfigs: number;
  };
}

export default function GuildOverviewPage() {
  const params = useParams();
  const router = useRouter();
  const guildId = params.guildId as string;
  const [guildData, setGuildData] = useState<GuildData | null>(null);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    async function fetchData() {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/guild/${guildId}`);
        const json = await response.json();
        if (json.success) setGuildData(json.data);
      } catch {}
    }

    fetchData();
  }, [guildId, router]);

  const stats = guildData ? [
    { label: 'Total Verifications', value: guildData._count.passports, icon: Verified, color: '#00e676' },
    { label: 'Log Entries', value: guildData._count.verificationLogs, icon: Activity, color: '#ffab00' },
    { label: 'API Keys', value: guildData._count.apiKeys, icon: Key, color: '#00c853' },
    { label: 'Webhooks', value: guildData._count.webhookConfigs, icon: Webhook, color: '#00c853' }
  ] : [];

  return (
    <div style={{ padding: '32px 40px', maxWidth: 1000, margin: '0 auto' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 4px' }}>Overview</h1>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: 0, fontFamily: '"JetBrains Mono", monospace' }}>
          {guildId}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
        {stats.length > 0 ? stats.map(stat => (
          <div key={stat.label} className="glass-panel" style={{ padding: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <stat.icon size={16} style={{ color: stat.color }} />
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>{stat.label}</span>
            </div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{stat.value}</div>
          </div>
        )) : (
          <>
            {[1,2,3,4].map(i => (
              <div key={i} className="glass-panel" style={{ padding: 20 }}>
                <div style={{ height: 16, width: '60%', background: 'rgba(255,255,255,0.05)', borderRadius: 4, marginBottom: 10 }} />
                <div style={{ height: 28, width: '40%', background: 'rgba(255,255,255,0.05)', borderRadius: 4 }} />
              </div>
            ))}
          </>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        <div className="glass-panel" style={{ padding: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 500, margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Verified size={16} style={{ color: 'var(--primary)' }} />
            Verification
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: '0 0 16px', lineHeight: 1.5 }}>
            Configure verification methods, roles, and timeouts for new members.
          </p>
          <button
            className="btn-ghost"
            onClick={() => router.push(`/servers/${guildId}/verification`)}
            style={{ width: '100%', fontSize: 13, padding: '8px 0' }}
          >
            Open Settings
          </button>
        </div>

        <div className="glass-panel" style={{ padding: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 500, margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <BarChart3 size={16} style={{ color: 'var(--primary)' }} />
            Analytics
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: '0 0 16px', lineHeight: 1.5 }}>
            View verification trends, success rates, and member activity.
          </p>
          <button
            className="btn-ghost"
            onClick={() => router.push(`/servers/${guildId}/analytics`)}
            style={{ width: '100%', fontSize: 13, padding: '8px 0' }}
          >
            View Analytics
          </button>
        </div>

        <div className="glass-panel" style={{ padding: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 500, margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Activity size={16} style={{ color: 'var(--primary)' }} />
            Logs
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, margin: '0 0 16px', lineHeight: 1.5 }}>
            Browse and search through verification logs and events.
          </p>
          <button
            className="btn-ghost"
            onClick={() => router.push(`/servers/${guildId}/logs`)}
            style={{ width: '100%', fontSize: 13, padding: '8px 0' }}
          >
            View Logs
          </button>
        </div>
      </div>
    </div>
  );
}
