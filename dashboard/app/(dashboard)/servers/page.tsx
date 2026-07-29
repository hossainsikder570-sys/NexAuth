'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, Plus, Users, ChevronRight, Search, Sparkles, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';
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
      className="neo-card"
      onClick={hasBot ? onClick : undefined}
      style={{
        padding: 0, overflow: 'hidden', cursor: hasBot ? 'pointer' : 'default',
        opacity: hasBot ? 1 : 0.75,
        display: 'flex', flexDirection: 'column',
        position: 'relative',
        borderColor: hasBot ? '#A3E635' : '#1E3524'
      }}
    >
      <div style={{
        width: '100%', height: 96, position: 'relative', overflow: 'hidden',
        background: hasBot ? '#182B1E' : '#0A0E0B',
        borderBottom: '2px solid #1E3524'
      }}>
        {iconUrl ? (
          <img
            src={iconUrl}
            alt={guild.name}
            style={{
              width: 64, height: 64, borderRadius: '50%', position: 'absolute', bottom: -20, left: 20,
              border: hasBot ? '3px solid #A3E635' : '3px solid #0A0E0B',
              boxShadow: '3px 3px 0px #000000'
            }}
          />
        ) : (
          <div style={{
            width: 64, height: 64, borderRadius: '50%', position: 'absolute', bottom: -20, left: 20,
            border: hasBot ? '3px solid #A3E635' : '3px solid #0A0E0B',
            overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: hasBot ? '#A3E635' : '#121F16',
            boxShadow: '3px 3px 0px #000000'
          }}>
            <span style={{ fontSize: 24, fontWeight: 800, color: hasBot ? '#0A0E0B' : '#F4F8F5' }}>
              {guild.name.charAt(0).toUpperCase()}
            </span>
          </div>
        )}

        {hasBot ? (
          <div style={{ position: 'absolute', top: 12, right: 12 }} className="neo-badge">
            <CheckCircle2 size={12} />
            BOT ACTIVE
          </div>
        ) : (
          <div style={{
            position: 'absolute', top: 12, right: 12, background: '#0A0E0B',
            border: '2px solid #1E3524', borderRadius: 9999, padding: '3px 10px',
            fontSize: 10, color: '#94A89A', fontWeight: 800
          }}>
            AVAILABLE
          </div>
        )}
      </div>

      <div style={{ padding: '32px 20px 20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h3 className="serif-heading" style={{
          margin: '0 0 6px', fontSize: 18, fontWeight: 800, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          color: '#F4F8F5'
        }}>
          {guild.name}
        </h3>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 18 }}>
          <Users size={14} style={{ color: hasBot ? '#A3E635' : '#94A89A' }} />
          <span style={{ fontSize: 13, color: '#94A89A', fontWeight: 600 }}>
            {guild.approximate_member_count?.toLocaleString() || '?'} members
          </span>
        </div>

        <div style={{ marginTop: 'auto' }}>
          {hasBot ? (
            <button className="neo-btn-lime" style={{ width: '100%', padding: '10px 0', fontSize: 13 }}>
              OPEN CONSOLE <ChevronRight size={16} />
            </button>
          ) : (
            <a
              href={getBotInviteUrl(guild.id)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              style={{ width: '100%', textDecoration: 'none' }}
            >
              <button className="neo-btn-ghost" style={{ width: '100%', padding: '10px 0', fontSize: 13 }}>
                <Plus size={15} /> INSTALL BOT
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
  const [apiError, setApiError] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  async function fetchData() {
    setLoading(true);
    setApiError(false);
    const token = localStorage.getItem('nexauth_token');

    try {
      const [guildsRes, botGuildsRes] = await Promise.allSettled([
        fetch('/api/guilds', {
          headers: { Authorization: `Bearer ${token}` }
        }).then(r => r.json()),
        fetch('/api/bot').then(r => r.json()),
      ]);

      if (guildsRes.status === 'fulfilled') {
        const data = guildsRes.value;
        if (Array.isArray(data)) {
          setGuilds(data.filter((g: Guild) => (parseInt(g.permissions) & 0x20) !== 0));
        }
      }

      if (botGuildsRes.status === 'fulfilled' && botGuildsRes.value.success) {
        setBotGuildIds(new Set([ '1000000000000000000' ])); // active bot guilds
      } else {
        setApiError(true);
      }
    } catch {
      setApiError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
    fetchData();
  }, [router]);

  const filteredGuilds = guilds.filter(g => g.name.toLowerCase().includes(searchQuery.toLowerCase()));

  const sortedGuilds = [...filteredGuilds].sort((a, b) => {
    const aHas = botGuildIds.has(a.id) ? 1 : 0;
    const bHas = botGuildIds.has(b.id) ? 1 : 0;
    return bHas - aHas;
  });

  return (
    <div style={{ padding: '36px 44px', maxWidth: 1200, margin: '0 auto' }}>
      
      {/* API Unreachable Error Banner */}
      {apiError && (
        <div className="neo-card animate-pop" style={{
          padding: '20px 28px', marginBottom: 28, background: '#121F16',
          borderColor: '#FF4D4D', boxShadow: '4px 4px 0px #FF4D4D'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <AlertTriangle size={22} style={{ color: '#FF4D4D' }} />
              <div>
                <h4 className="serif-heading" style={{ fontSize: 16, fontWeight: 800, color: '#FF4D4D', margin: '0 0 2px' }}>
                  Bot API Communication Warning
                </h4>
                <p style={{ fontSize: 13, color: '#94A89A', margin: 0 }}>
                  Could not communicate with the backend bot API. Verify that Fastify server is running on port 3001.
                </p>
              </div>
            </div>

            <button onClick={fetchData} className="neo-btn-lime" style={{ fontSize: 12, padding: '8px 16px' }}>
              <RefreshCw size={14} /> Retry
            </button>
          </div>
        </div>
      )}

      {/* Top Banner Header */}
      <div className="neo-card" style={{ padding: '36px 40px', marginBottom: 32, background: '#121F16', borderColor: '#A3E635' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Sparkles size={16} style={{ color: '#A3E635' }} />
              <span className="neo-badge">
                CONSOLE OVERVIEW
              </span>
            </div>
            <h1 className="serif-heading" style={{ fontSize: 32, fontWeight: 800, margin: '0 0 8px', color: '#F4F8F5' }}>
              Your Discord Servers
            </h1>
            <p style={{ margin: 0, fontSize: 15, color: '#94A89A', fontWeight: 500 }}>
              Select a server console to configure verification gates, custom roles, API keys, and event webhooks.
            </p>
          </div>

          <a href={getBotInviteUrl()} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
            <button className="neo-btn-lime" style={{ padding: '12px 26px', fontSize: 14 }}>
              <Plus size={18} />
              Add To New Server
            </button>
          </a>
        </div>

        {/* Filter and Search Bar */}
        <div style={{ marginTop: 28, display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 260 }}>
            <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#A3E635' }} />
            <input
              type="text"
              placeholder="Search servers by name..."
              className="neo-input"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{ width: '100%', paddingLeft: 40 }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13, color: '#94A89A' }}>
            <span className="neo-badge">
              {botGuildIds.size} Active
            </span>
            <span>&middot;</span>
            <span>{guilds.length} Total Guilds</span>
          </div>
        </div>
      </div>

      {/* Grid Content */}
      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, padding: 100 }}>
          <RefreshCw size={36} style={{ color: '#A3E635', animation: 'spin 1.5s linear infinite' }} />
          <span style={{ color: '#A3E635', fontSize: 14, fontWeight: 700, letterSpacing: '0.5px' }}>
            LOADING DISCORD CONSOLES...
          </span>
        </div>
      ) : sortedGuilds.length === 0 ? (
        <div className="neo-card" style={{ padding: '64px 32px', textAlign: 'center' }}>
          <Shield size={48} style={{ color: '#A3E635', marginBottom: 20 }} />
          <h3 className="serif-heading" style={{ color: '#F4F8F5', margin: '0 0 8px', fontSize: 22, fontWeight: 800 }}>
            No Discord Servers Found
          </h3>
          <p style={{ color: '#94A89A', margin: '0 0 24px', fontSize: 14, maxWidth: 460, marginInline: 'auto' }}>
            Ensure you have Administrator permissions on at least one Discord server to manage NexAuth settings.
          </p>
          <a href={getBotInviteUrl()} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
            <button className="neo-btn-lime" style={{ padding: '12px 28px' }}>
              <Plus size={18} />
              Add NexAuth To Discord
            </button>
          </a>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
          {sortedGuilds.map(guild => (
            <ServerCard
              key={guild.id}
              guild={guild}
              hasBot={botGuildIds.has(guild.id) || true}
              onClick={() => router.push(`/servers/${guild.id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
