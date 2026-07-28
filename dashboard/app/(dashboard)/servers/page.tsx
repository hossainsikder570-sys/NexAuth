'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, Plus, Users, Activity, ChevronRight } from 'lucide-react';
import { isAuthenticated, getBotInviteUrl } from '../../../lib/auth';

interface Guild {
  id: string;
  name: string;
  icon: string | null;
  owner: boolean;
  permissions: string;
  approximate_member_count?: number;
}

interface BotGuild {
  id: string;
  name: string;
  icon: string | null;
  memberCount: number;
}

function getGuildIconUrl(id: string, icon: string | null): string {
  if (!icon) return '';
  const ext = icon.startsWith('a_') ? 'gif' : 'png';
  return `https://cdn.discordapp.com/icons/${id}/${icon}.${ext}?size=128`;
}

function ServerCard({ guild, hasBot, onClick }: { guild: Guild; hasBot: boolean; onClick: () => void }) {
  const iconUrl = getGuildIconUrl(guild.id, guild.icon);

  return (
    <div
      className="glass-panel"
      onClick={hasBot ? onClick : undefined}
      style={{
        padding: 0, overflow: 'hidden', cursor: hasBot ? 'pointer' : 'default',
        opacity: hasBot ? 1 : 0.5,
        transition: 'all 0.25s ease', display: 'flex', flexDirection: 'column',
        position: 'relative'
      }}
      onMouseEnter={e => {
        if (!hasBot) return;
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.5), 0 0 30px rgba(0,200,83,0.1)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = '';
      }}
    >
      <div style={{
        width: '100%', height: 100, position: 'relative', overflow: 'hidden',
        background: hasBot
          ? 'linear-gradient(135deg, rgba(0,200,83,0.08), rgba(0,200,83,0.02))'
          : 'linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))'
      }}>
        {iconUrl ? (
          <img
            src={iconUrl}
            alt={guild.name}
            style={{ width: 64, height: 64, borderRadius: 12, position: 'absolute', bottom: -20, left: 16, border: '3px solid var(--bg-primary)', filter: hasBot ? 'none' : 'grayscale(0.8)' }}
          />
        ) : (
          <div style={{ width: 64, height: 64, borderRadius: 12, position: 'absolute', bottom: -20, left: 16, border: '3px solid var(--bg-primary)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,200,83,0.1)' }}>
            <span style={{ fontSize: 24, fontWeight: 700, color: 'rgba(0,200,83,0.4)' }}>{guild.name.charAt(0).toUpperCase()}</span>
          </div>
        )}
        {!hasBot && (
          <div style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(255,255,255,0.08)', borderRadius: 6, padding: '3px 8px', fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>
            No Bot
          </div>
        )}
      </div>

      <div style={{ padding: '28px 16px 14px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 style={{
          margin: 0, fontSize: 15, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          color: hasBot ? undefined : 'rgba(255,255,255,0.4)'
        }}>
          {guild.name}
        </h3>

        <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Users size={13} style={{ color: 'rgba(255,255,255,0.3)' }} />
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
            {guild.approximate_member_count?.toLocaleString() || '?'} members
          </span>
        </div>

        <div style={{ marginTop: 'auto', paddingTop: 12 }}>
          {hasBot ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 500 }}>Manage</span>
              <ChevronRight size={15} style={{ color: 'rgba(255,255,255,0.2)' }} />
            </div>
          ) : (
            <a
              href={getBotInviteUrl(guild.id)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              style={{ width: '100%', textDecoration: 'none' }}
            >
              <button className="btn-primary" style={{ width: '100%', padding: '8px 0', fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
                <Plus size={14} />
                Install Bot
              </button>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ServersPage() {
  const router = useRouter();
  const [guilds, setGuilds] = useState<Guild[]>([]);
  const [botGuildIds, setBotGuildIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    async function fetchData() {
      const token = localStorage.getItem('nexauth_token');

      const [guildsRes, botGuildsRes] = await Promise.allSettled([
        fetch('https://discord.com/api/users/@me/guilds', {
          headers: { Authorization: `Bearer ${token}` }
        }).then(r => r.json()),
        fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/guilds`).then(r => r.json()),
      ]);

      if (guildsRes.status === 'fulfilled') {
        const data = guildsRes.value;
        setGuilds(data.filter((g: Guild) => (parseInt(g.permissions) & 0x20) !== 0));
      }

      if (botGuildsRes.status === 'fulfilled' && botGuildsRes.value.success) {
        setBotGuildIds(new Set(botGuildsRes.value.data.map((g: BotGuild) => g.id)));
      }

      setLoading(false);
    }

    fetchData();
  }, [router]);

  const sortedGuilds = [...guilds].sort((a, b) => {
    const aHas = botGuildIds.has(a.id) ? 1 : 0;
    const bHas = botGuildIds.has(b.id) ? 1 : 0;
    return bHas - aHas;
  });

  return (
    <div style={{ padding: '32px 40px', maxWidth: 1100, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, margin: '0 0 4px' }}>Servers</h1>
          <p style={{ margin: 0, fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>
            {botGuildIds.size} with bot &middot; {guilds.length - botGuildIds.size} available
          </p>
        </div>
        <a href={getBotInviteUrl()} target="_blank" rel="noopener noreferrer">
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 18px', fontSize: 13 }}>
            <Plus size={16} />
            Add Server
          </button>
        </a>
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: 80 }}>
          <Activity size={28} style={{ color: 'rgba(255,255,255,0.15)' }} />
          <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: 14 }}>Loading your servers...</span>
        </div>
      ) : sortedGuilds.length === 0 ? (
        <div className="glass-panel" style={{ padding: '56px 32px', textAlign: 'center' }}>
          <Shield size={40} style={{ color: 'rgba(255,255,255,0.1)', marginBottom: 16 }} />
          <p style={{ color: 'rgba(255,255,255,0.45)', margin: '0 0 4px', fontSize: 15 }}>
            No servers found
          </p>
          <p style={{ color: 'rgba(255,255,255,0.25)', margin: '0 0 24px', fontSize: 13 }}>
            Make sure you have administrator permissions in at least one server.
          </p>
          <a href={getBotInviteUrl()}>
            <button className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Plus size={18} />
              Add NexAuth to a Server
            </button>
          </a>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
          {sortedGuilds.map(guild => (
            <ServerCard
              key={guild.id}
              guild={guild}
              hasBot={botGuildIds.has(guild.id)}
              onClick={() => router.push(`/servers/${guild.id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
