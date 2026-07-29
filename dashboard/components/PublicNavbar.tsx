'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Shield, Crown, ExternalLink } from 'lucide-react';
import { getDiscordLoginUrl, getBotInviteUrl, isAuthenticated } from '../lib/auth';
import { useEffect, useState } from 'react';

export default function PublicNavbar() {
  const pathname = usePathname();
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    setAuthed(isAuthenticated());
  }, []);

  const navLinks = [
    { label: 'Services', href: '/' },
    { label: 'Dashboard', href: '/servers' },
    { label: 'Status', href: '/status' },
    { label: 'Terms', href: '/terms' },
    { label: 'Privacy', href: '/privacy' },
  ];

  function isActive(href: string) {
    const safePathname = pathname || '';
    if (href === '/') return safePathname === '/';
    return safePathname.startsWith(href);
  }

  return (
    <div style={{
      position: 'sticky', top: 16, zIndex: 100, padding: '0 20px',
      display: 'flex', justifyContent: 'center', width: '100%'
    }}>
      <header style={{
        maxWidth: 1120, width: '100%', height: 64,
        background: '#121F16',
        border: '2px solid #A3E635',
        borderRadius: 9999,
        padding: '0 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '4px 4px 0px #000000',
        transition: 'box-shadow 0.2s ease, transform 0.2s ease'
      }}>
        {/* Brand Logo with hover scaling */}
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 38, height: 38, borderRadius: '50%',
            background: '#A3E635',
            border: '2px solid #0A0E0B',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '2px 2px 0px #000000',
            transition: 'transform 0.2s ease'
          }}>
            <Shield size={20} style={{ color: '#0A0E0B' }} />
          </div>
          <span className="serif-heading" style={{
            fontWeight: 800, fontSize: 22, color: '#F4F8F5', letterSpacing: '-0.5px'
          }}>
            NexAuth
          </span>
        </Link>

        {/* Navigation Links with animated underlines */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          {navLinks.map(link => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`neo-nav-link ${active ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="neo-badge">
            <Crown size={13} />
            PREMIUM BOT
          </div>

          {authed ? (
            <Link href="/servers" style={{ textDecoration: 'none' }}>
              <button className="neo-btn-lime" style={{ padding: '8px 20px', fontSize: 13 }}>
                Console
              </button>
            </Link>
          ) : (
            <a href={getBotInviteUrl()} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
              <button className="neo-btn-lime" style={{ padding: '8px 22px', fontSize: 13 }}>
                Add To Discord
              </button>
            </a>
          )}
        </div>
      </header>
    </div>
  );
}
