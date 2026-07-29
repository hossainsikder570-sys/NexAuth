'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Shield, Verified, Activity, BarChart3, Key, Webhook, ChevronRight, Sparkles, Lock } from 'lucide-react';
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
  const guildId = (params?.guildId as string) || '';
  const [guildData, setGuildData] = useState<GuildData | null>(null);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    async function fetchData() {
      try {
        const response = await fetch(`/api/guild/${guildId}`);
        const json = await response.json();
        if (json.success) setGuildData(json.data);
      } catch {}
    }

    if (guildId) fetchData();
  }, [guildId, router]);

  const stats = [
    { label: 'Total Verifications', value: guildData?._count?.passports || 0, icon: Verified, trend: 'Verified Passports' },
    { label: 'Log Entries', value: guildData?._count?.verificationLogs || 0, icon: Activity, trend: 'Audit Logs' },
    { label: 'API Keys Active', value: guildData?._count?.apiKeys || 0, icon: Key, trend: 'API Credentials' },
    { label: 'Active Webhooks', value: guildData?._count?.webhookConfigs || 0, icon: Webhook, trend: 'Push Streams' }
  ];

  const modules = [
    {
      title: 'Member Verification',
      description: 'Configure OAuth2 flows, automatic roles, verification gates, and captcha methods.',
      icon: Verified,
      path: `/servers/${guildId}/verification`,
      badge: 'Core Gate'
    },
    {
      title: 'Realtime Analytics',
      description: 'Track daily member verification trends, success rates, and user retention metrics.',
      icon: BarChart3,
      path: `/servers/${guildId}/analytics`,
      badge: 'Live Data'
    },
    {
      title: 'Audit Logs',
      description: 'Searchable timeline of all verification attempts, IP detections, and security events.',
      icon: Activity,
      path: `/servers/${guildId}/logs`,
      badge: 'Security'
    },
    {
      title: 'API Keys & Secrets',
      description: 'Manage REST API tokens for programmatic server verification and external bot access.',
      icon: Key,
      path: `/servers/${guildId}/api-keys`,
      badge: 'Developer'
    },
    {
      title: 'Webhooks & Events',
      description: 'Receive HTTP push notifications whenever a member completes or fails verification.',
      icon: Webhook,
      path: `/servers/${guildId}/webhooks`,
      badge: 'Integrations'
    },
    {
      title: 'Custom Branding',
      description: 'Customize embed colors, verification portal logos, and custom landing page banners.',
      icon: Sparkles,
      path: `/servers/${guildId}/branding`,
      badge: 'Custom UI'
    }
  ];

  return (
    <div style={{ padding: '36px 44px', maxWidth: 1150, margin: '0 auto' }}>
      {/* Header Info */}
      <div style={{ marginBottom: 32, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <span className="pulse-lime" />
            <span className="neo-badge">
              GUILD CONSOLE
            </span>
          </div>
          <h1 className="serif-heading" style={{ fontSize: 32, fontWeight: 800, margin: '0 0 4px', color: '#F4F8F5' }}>
            Server Overview
          </h1>
          <p style={{ color: '#94A89A', fontSize: 13, margin: 0, fontFamily: '"JetBrains Mono", monospace' }}>
            Guild ID: {guildId}
          </p>
        </div>

        <button
          className="neo-btn-ghost"
          onClick={() => router.push(`/servers/${guildId}/verification`)}
          style={{ padding: '10px 20px', fontSize: 13 }}
        >
          <Lock size={15} />
          VERIFICATION SETTINGS
        </button>
      </div>

      {/* Metrics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20, marginBottom: 36 }}>
        {stats.map(stat => (
          <div key={stat.label} className="neo-card" style={{ padding: '24px 22px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div style={{
                width: 38, height: 38, borderRadius: '50%',
                background: '#A3E635', border: '2px solid #0A0E0B',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <stat.icon size={20} style={{ color: '#0A0E0B' }} />
              </div>
              <span className="neo-badge" style={{ fontSize: 10 }}>
                {stat.trend}
              </span>
            </div>
            <div className="serif-heading" style={{ fontSize: 36, fontWeight: 800, color: '#A3E635' }}>
              {stat.value.toLocaleString()}
            </div>
            <div style={{ color: '#94A89A', fontSize: 13, marginTop: 4, fontWeight: 600 }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Modules Grid */}
      <h2 className="serif-heading" style={{ fontSize: 22, fontWeight: 800, margin: '0 0 20px', color: '#F4F8F5', display: 'flex', alignItems: 'center', gap: 10 }}>
        <Shield size={20} style={{ color: '#A3E635' }} />
        Security Modules & Tools
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
        {modules.map(mod => (
          <div
            key={mod.title}
            className="neo-card"
            onClick={() => router.push(mod.path)}
            style={{
              padding: '28px 24px', cursor: 'pointer', display: 'flex', flexDirection: 'column',
              borderColor: '#1E3524'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div style={{
                width: 42, height: 42, borderRadius: '50%',
                background: '#A3E635', border: '2px solid #0A0E0B',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <mod.icon size={22} style={{ color: '#0A0E0B' }} />
              </div>
              <span className="neo-badge">
                {mod.badge}
              </span>
            </div>

            <h3 className="serif-heading" style={{ fontSize: 20, fontWeight: 800, margin: '0 0 8px', color: '#F4F8F5' }}>
              {mod.title}
            </h3>

            <p style={{ color: '#94A89A', fontSize: 14, margin: '0 0 20px', lineHeight: 1.5, flex: 1, fontWeight: 500 }}>
              {mod.description}
            </p>

            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              paddingTop: 14, borderTop: '1px solid #1E3524'
            }}>
              <span style={{ fontSize: 13, color: '#A3E635', fontWeight: 800 }}>CONFIGURE MODULE</span>
              <ChevronRight size={16} style={{ color: '#A3E635' }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
