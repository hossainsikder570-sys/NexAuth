'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  Shield, LayoutDashboard, User, Activity, LogOut,
  ChevronLeft, ChevronRight, Verified, BarChart3, FileText, Key,
  Palette, Webhook, Sparkles, Server, AlertTriangle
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
  { label: 'System Status', icon: Activity, path: '/status' },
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
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const safePathname = pathname || '';
  const guildMatch = safePathname.match(/^\/servers\/([^/]+)/);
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
      fetch('/api/guilds', {
        headers: { Authorization: `Bearer ${token}` }
      }).then(r => r.json()).then(guilds => {
        if (Array.isArray(guilds)) {
          const g = guilds.find((x: { id: string }) => x.id === guildId);
          if (g) setGuildName(g.name);
        }
      }).catch(() => {});
    }
  }, [router, guildId]);

  function confirmLogout() {
    localStorage.removeItem('nexauth_token');
    setShowLogoutModal(false);
    router.push('/');
  }

  function isActive(path: string) {
    if (path === '') return safePathname === `/servers/${guildId}`;
    if (path.startsWith('/servers/')) return safePathname.startsWith(path);
    if (isServerPage && path.startsWith('/')) return false;
    if (isServerPage) return safePathname === `/servers/${guildId}${path}`;
    return safePathname.startsWith(path);
  }

  const getPageTitle = () => {
    if (!isServerPage) {
      if (safePathname.includes('/account')) return 'Account Settings';
      if (safePathname.includes('/status')) return 'System Health & Status';
      return 'Servers & Consoles';
    }
    const currentNavItem = serverNav.find(item => isActive(item.path));
    return currentNavItem ? currentNavItem.label : 'Server Control Panel';
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0A0E0B' }}>
      {/* Sign Out Confirmation Modal */}
      {showLogoutModal && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          background: 'rgba(5, 8, 6, 0.85)',
          backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 20
        }} className="animate-fade">
          <div className="neo-card animate-pop" style={{
            maxWidth: 440, width: '100%', padding: '36px 32px', textAlign: 'center',
            background: '#121F16', border: '2px solid #A3E635', boxShadow: '6px 6px 0px #000000'
          }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
              <div style={{
                width: 56, height: 56, borderRadius: '50%', background: '#FF4D4D',
                border: '2px solid #0A0E0B', display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '3px 3px 0px #000000'
              }}>
                <AlertTriangle size={28} style={{ color: '#FFFFFF' }} />
              </div>
            </div>

            <h3 className="serif-heading" style={{ fontSize: 24, fontWeight: 800, color: '#F4F8F5', margin: '0 0 10px' }}>
              Sign Out of NexAuth?
            </h3>
            <p style={{ fontSize: 14, color: '#94A89A', margin: '0 0 28px', lineHeight: 1.5 }}>
              Are you sure you want to end your current session? You will need to log in again via Discord.
            </p>

            <div style={{ display: 'flex', gap: 14, justifyContent: 'center' }}>
              <button
                onClick={() => setShowLogoutModal(false)}
                className="neo-btn-ghost"
                style={{ flex: 1, padding: '12px', fontSize: 14 }}
              >
                Cancel
              </button>
              <button
                onClick={confirmLogout}
                className="neo-btn-red"
                style={{ flex: 1, padding: '12px', fontSize: 14 }}
              >
                Yes, Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dark Neobrutalist Sidebar */}
      <aside style={{
        width: collapsed ? 76 : 270,
        minHeight: '100vh',
        background: '#121F16',
        color: '#F4F8F5',
        borderRight: '2px solid #1E3524',
        display: 'flex', flexDirection: 'column',
        transition: 'width 0.2s ease',
        position: 'sticky', top: 0, height: '100vh',
        overflow: 'hidden', zIndex: 30,
        boxShadow: '4px 0 0px #000000'
      }}>
        {/* Brand Header */}
        <div style={{
          padding: collapsed ? '20px 0' : '20px 22px',
          display: 'flex', alignItems: 'center', gap: 12,
          borderBottom: '2px solid #1E3524',
          justifyContent: collapsed ? 'center' : 'flex-start'
        }}>
          <div style={{
            position: 'relative',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            {botUser && getBotAvatarUrl(botUser) ? (
              <img
                src={getBotAvatarUrl(botUser)}
                alt={botUser.username}
                style={{
                  width: 38, height: 38, borderRadius: '50%', flexShrink: 0,
                  border: '2px solid #A3E635'
                }}
              />
            ) : (
              <div style={{
                width: 38, height: 38, borderRadius: '50%',
                background: '#A3E635',
                border: '2px solid #0A0E0B',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Shield size={20} style={{ color: '#0A0E0B' }} />
              </div>
            )}
            <span className="pulse-lime" style={{ position: 'absolute', bottom: -2, right: -2 }} />
          </div>

          {!collapsed && (
            <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <span className="serif-heading" style={{ fontWeight: 800, fontSize: 18, color: '#F4F8F5', letterSpacing: '-0.3px' }}>
                {botUser?.username || 'NexAuth'}
              </span>
              <span style={{ fontSize: 11, color: '#A3E635', fontWeight: 700, letterSpacing: '0.5px' }}>
                NEOBRUTAL PRO
              </span>
            </div>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="scrollbar-thin" style={{ flex: 1, padding: collapsed ? '12px 0' : '16px 14px', display: 'flex', flexDirection: 'column', gap: 6, overflowY: 'auto' }}>
          {!isServerPage && mainNav.map(item => {
            const active = isActive(item.path);
            return (
              <button
                key={item.path}
                onClick={() => router.push(item.path)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: collapsed ? '12px 0' : '12px 16px',
                  background: active ? '#A3E635' : 'transparent',
                  border: active ? '2px solid #0A0E0B' : '2px solid transparent',
                  color: active ? '#0A0E0B' : '#94A89A',
                  cursor: 'pointer', borderRadius: 9999, fontSize: 14, fontWeight: active ? 800 : 600,
                  justifyContent: collapsed ? 'center' : 'flex-start',
                  boxShadow: active ? '3px 3px 0px #000000' : 'none',
                  transition: 'all 0.15s ease'
                }}
                title={collapsed ? item.label : undefined}
              >
                <item.icon size={19} style={{ flexShrink: 0, color: active ? '#0A0E0B' : undefined }} />
                {!collapsed && item.label}
              </button>
            );
          })}

          {isServerPage && (
            <>
              <button
                onClick={() => router.push('/servers')}
                style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: collapsed ? '12px 0' : '10px 14px',
                  background: '#0A0E0B', border: '1px solid #1E3524',
                  color: '#F4F8F5', cursor: 'pointer', borderRadius: 12, fontSize: 13, fontWeight: 600,
                  justifyContent: collapsed ? 'center' : 'flex-start', marginBottom: 8
                }}
                title={collapsed ? 'Back to Servers' : undefined}
              >
                <ChevronLeft size={16} />
                {!collapsed && 'All Consoles'}
              </button>

              {!collapsed && (
                <div style={{
                  padding: '8px 12px 6px', fontSize: 12, color: '#A3E635', fontWeight: 800,
                  textTransform: 'uppercase', letterSpacing: '0.8px', overflow: 'hidden',
                  textOverflow: 'ellipsis', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: 6
                }}>
                  <Server size={14} />
                  {guildName || guildId}
                </div>
              )}

              {serverNav.map(item => {
                const active = isActive(item.path);
                return (
                  <button
                    key={item.path}
                    onClick={() => router.push(`/servers/${guildId}${item.path}`)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 12, padding: collapsed ? '12px 0' : '11px 16px',
                      background: active ? '#A3E635' : 'transparent',
                      border: active ? '2px solid #0A0E0B' : '2px solid transparent',
                      color: active ? '#0A0E0B' : '#94A89A',
                      cursor: 'pointer', borderRadius: 9999, fontSize: 14, fontWeight: active ? 800 : 600,
                      justifyContent: collapsed ? 'center' : 'flex-start',
                      boxShadow: active ? '3px 3px 0px #000000' : 'none',
                      transition: 'all 0.15s ease'
                    }}
                    title={collapsed ? item.label : undefined}
                  >
                    <item.icon size={19} style={{ flexShrink: 0, color: active ? '#0A0E0B' : undefined }} />
                    {!collapsed && item.label}
                  </button>
                );
              })}
            </>
          )}
        </nav>

        {/* Sidebar Controls */}
        <div style={{
          padding: collapsed ? '12px 0' : '16px',
          borderTop: '2px solid #1E3524',
          display: 'flex', flexDirection: 'column', gap: 8
        }}>
          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start',
              gap: 10, padding: '10px 14px',
              background: 'transparent', border: '1px solid #1E3524', color: '#F4F8F5',
              cursor: 'pointer', borderRadius: 9999, fontSize: 13, fontWeight: 600
            }}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
            {!collapsed && 'Collapse'}
          </button>

          <button
            onClick={() => setShowLogoutModal(true)}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start',
              gap: 10, padding: '10px 14px',
              background: '#FF4D4D', border: '2px solid #0A0E0B', color: '#FFFFFF',
              cursor: 'pointer', borderRadius: 9999, fontSize: 13, fontWeight: 800,
              boxShadow: '2px 2px 0px #000000'
            }}
          >
            <LogOut size={18} />
            {!collapsed && 'Sign Out'}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, minHeight: '100vh' }}>
        {/* Top Header */}
        <header style={{
          height: 68, borderBottom: '2px solid #1E3524',
          background: '#121F16',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 40px', position: 'sticky', top: 0, zIndex: 20
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <h2 className="serif-heading" style={{ fontSize: 22, fontWeight: 800, color: '#F4F8F5', margin: 0 }}>
              {getPageTitle()}
            </h2>
            {isServerPage && guildName && (
              <span className="neo-badge">
                {guildName}
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div className="neo-badge">
              <span className="pulse-lime" />
              SYSTEM ONLINE
            </div>
          </div>
        </header>

        <main style={{ flex: 1, overflow: 'auto', background: '#0A0E0B' }}>
          {children}
        </main>
      </div>
    </div>
  );
}
