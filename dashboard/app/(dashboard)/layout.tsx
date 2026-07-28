'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  Shield, LayoutDashboard, User, Activity, LogOut,
  ChevronLeft, ChevronRight, Verified, BarChart3, FileText, Key,
  Palette, Webhook
} from 'lucide-react';
import { isAuthenticated } from '../../lib/auth';

interface BotUser {
  id: string;
  username: string;
  avatar: string | null;
}

function getBotAvatarUrl(bot: BotUser): string {
  if (!bot.avatar) return '';
  const ext = bot.avatar.startsWith('a_') ? 'gif' : 'png';
  return `https://cdn.discordapp.com/avatars/${bot.id}/${bot.avatar}.${ext}?size=64`;
}

const mainNav = [
  { label: 'Overview', icon: LayoutDashboard, path: '/servers' },
  { label: 'Account', icon: User, path: '/account' },
  { label: 'Status', icon: Activity, path: '/status' },
];

const serverNav = [
  { label: 'Overview', icon: Shield, path: '' },
  { label: 'Verification', icon: Verified, path: '/verification' },
  { label: 'Embed Builder', icon: FileText, path: '/embed-builder' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics' },
  { label: 'Logs', icon: Activity, path: '/logs' },
  { label: 'API Keys', icon: Key, path: '/api-keys' },
  { label: 'Webhooks', icon: Webhook, path: '/webhooks' },
  { label: 'Branding', icon: Palette, path: '/branding' },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [botUser, setBotUser] = useState<BotUser | null>(null);
  const [guildName, setGuildName] = useState<string | null>(null);

  const guildMatch = pathname.match(/^\/servers\/([^/]+)/);
  const guildId = guildMatch?.[1] || null;
  const isServerPage = !!guildId;

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }

    fetch('/api/bot').then(r => r.json()).then(d => {
      if (d.success) setBotUser(d.data);
    }).catch(() => {});

    if (guildId) {
      const token = localStorage.getItem('nexauth_token');
      fetch('https://discord.com/api/users/@me/guilds', {
        headers: { Authorization: `Bearer ${token}` }
      }).then(r => r.json()).then(guilds => {
        const g = guilds.find((x: { id: string }) => x.id === guildId);
        if (g) setGuildName(g.name);
      }).catch(() => {});
    }
  }, [router, guildId]);

  function handleLogout() {
    localStorage.removeItem('nexauth_token');
    router.push('/');
  }

  function isActive(path: string) {
    if (path === '') return pathname === `/servers/${guildId}`;
    if (path.startsWith('/servers/')) return pathname.startsWith(path);
    if (isServerPage && path.startsWith('/')) return false;
    if (isServerPage) return pathname === `/servers/${guildId}${path}`;
    return pathname.startsWith(path);
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{
        width: collapsed ? 64 : 240,
        minHeight: '100vh',
        background: 'rgba(255,255,255,0.02)',
        borderRight: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', flexDirection: 'column',
        transition: 'width 0.2s ease',
        position: 'sticky', top: 0, height: '100vh',
        overflow: 'hidden', zIndex: 10
      }}>
        <div style={{
          padding: collapsed ? '16px 0' : '20px 20px',
          display: 'flex', alignItems: 'center', gap: 10,
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          justifyContent: collapsed ? 'center' : 'flex-start'
        }}>
          {botUser && getBotAvatarUrl(botUser) ? (
            <img
              src={getBotAvatarUrl(botUser)}
              alt={botUser.username}
              style={{ width: 32, height: 32, borderRadius: 8, flexShrink: 0 }}
            />
          ) : (
            <Shield size={28} style={{ color: 'var(--primary)', flexShrink: 0 }} />
          )}
          {!collapsed && (
            <span style={{ fontWeight: 700, fontSize: 16, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {botUser?.username || 'NexAuth'}
            </span>
          )}
        </div>

        <nav style={{ flex: 1, padding: collapsed ? '8px 0' : '12px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {!isServerPage && mainNav.map(item => (
            <button
              key={item.path}
              onClick={() => router.push(item.path)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: collapsed ? '10px 0' : '10px 12px',
                background: isActive(item.path) ? 'rgba(0,200,83,0.1)' : 'transparent',
                border: 'none', color: isActive(item.path) ? 'var(--primary)' : 'rgba(255,255,255,0.55)',
                cursor: 'pointer', borderRadius: 8, fontSize: 13, fontWeight: isActive(item.path) ? 500 : 400,
                justifyContent: collapsed ? 'center' : 'flex-start',
                borderLeft: isActive(item.path) && !collapsed ? '2px solid var(--primary)' : '2px solid transparent',
                transition: 'all 0.15s'
              }}
              title={collapsed ? item.label : undefined}
            >
              <item.icon size={18} style={{ flexShrink: 0 }} />
              {!collapsed && item.label}
            </button>
          ))}

          {isServerPage && (
            <>
              <button
                onClick={() => router.push('/servers')}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: collapsed ? '10px 0' : '10px 12px',
                  background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.4)',
                  cursor: 'pointer', borderRadius: 8, fontSize: 12,
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  marginBottom: 4
                }}
                title={collapsed ? 'Back to Servers' : undefined}
              >
                <ChevronLeft size={16} />
                {!collapsed && 'Back to Servers'}
              </button>

              {!collapsed && (
                <div style={{ padding: '4px 12px 8px', fontSize: 11, color: 'rgba(255,255,255,0.25)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {guildName || guildId}
                </div>
              )}

              {serverNav.map(item => (
                <button
                  key={item.path}
                  onClick={() => router.push(`/servers/${guildId}${item.path}`)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 10, padding: collapsed ? '10px 0' : '10px 12px',
                    background: isActive(item.path) ? 'rgba(0,200,83,0.1)' : 'transparent',
                    border: 'none', color: isActive(item.path) ? 'var(--primary)' : 'rgba(255,255,255,0.55)',
                    cursor: 'pointer', borderRadius: 8, fontSize: 13, fontWeight: isActive(item.path) ? 500 : 400,
                    justifyContent: collapsed ? 'center' : 'flex-start',
                    borderLeft: isActive(item.path) && !collapsed ? '2px solid var(--primary)' : '2px solid transparent',
                    transition: 'all 0.15s'
                  }}
                  title={collapsed ? item.label : undefined}
                >
                  <item.icon size={18} style={{ flexShrink: 0 }} />
                  {!collapsed && item.label}
                </button>
              ))}
            </>
          )}
        </nav>

        <div style={{
          padding: collapsed ? '8px 0' : '12px',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', flexDirection: 'column', gap: 4
        }}>
          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start',
              gap: 10, padding: collapsed ? '10px 0' : '10px 12px',
              background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.3)',
              cursor: 'pointer', borderRadius: 8, fontSize: 13
            }}
            title={collapsed ? 'Expand' : 'Collapse'}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            {!collapsed && 'Collapse'}
          </button>

          <button
            onClick={handleLogout}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start',
              gap: 10, padding: collapsed ? '10px 0' : '10px 12px',
              background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.3)',
              cursor: 'pointer', borderRadius: 8, fontSize: 13
            }}
            title={collapsed ? 'Sign Out' : undefined}
          >
            <LogOut size={18} />
            {!collapsed && 'Sign Out'}
          </button>
        </div>
      </aside>

      <main style={{ flex: 1, overflow: 'auto', minHeight: '100vh' }}>
        {children}
      </main>
    </div>
  );
}
