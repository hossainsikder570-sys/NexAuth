'use client';

import Link from 'next/link';
import { Shield, CheckCircle2, ArrowUpRight } from 'lucide-react';

export default function PublicFooter() {
  return (
    <footer style={{
      borderTop: '2px solid #A3E635',
      background: '#0A0E0B',
      padding: '64px 24px 40px',
      color: '#F4F8F5',
      marginTop: 80
    }}>
      <div style={{ maxWidth: 1120, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                background: '#A3E635',
                border: '2px solid #0A0E0B',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Shield size={20} style={{ color: '#0A0E0B' }} />
              </div>
              <span className="serif-heading" style={{ fontWeight: 800, fontSize: 22, color: '#F4F8F5', letterSpacing: '-0.5px' }}>
                NexAuth
              </span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.6, color: '#94A89A', margin: '0 0 20px' }}>
              Enterprise Discord security infrastructure, automated OAuth2 verification gates, and anti-nuke member management platform.
            </p>
            <div className="neo-badge">
              <CheckCircle2 size={13} />
              DISCORD BOT ONLINE
            </div>
          </div>

          <div>
            <h4 className="serif-heading" style={{ color: '#A3E635', fontSize: 18, fontWeight: 700, margin: '0 0 18px' }}>Services</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14 }}>
              <Link href="/servers" className="neo-footer-link">Server Consoles</Link>
              <Link href="/status" className="neo-footer-link">Status Monitor</Link>
              <Link href="/#features" className="neo-footer-link">Verification Methods</Link>
              <Link href="/#faq" className="neo-footer-link">Security FAQ</Link>
            </div>
          </div>

          <div>
            <h4 className="serif-heading" style={{ color: '#A3E635', fontSize: 18, fontWeight: 700, margin: '0 0 18px' }}>Governance</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 14 }}>
              <Link href="/terms" className="neo-footer-link">Terms of Service</Link>
              <Link href="/privacy" className="neo-footer-link">Privacy Policy</Link>
              <a href="https://discord.com/terms" target="_blank" rel="noopener noreferrer" className="neo-footer-link">
                Discord Terms <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="serif-heading" style={{ color: '#A3E635', fontSize: 18, fontWeight: 700, margin: '0 0 18px' }}>Developers</h4>
            <p style={{ fontSize: 13, color: '#94A89A', lineHeight: 1.6, margin: '0 0 16px' }}>
              Full REST API, real-time webhooks, and multi-step IP risk analysis built for high-scale Discord communities.
            </p>
            <div style={{ fontSize: 12, fontFamily: '"JetBrains Mono", monospace', color: '#A3E635' }}>
              SUPPORT: dev@nexauth.io
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid #1E3524', paddingTop: 28,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16,
          fontSize: 13, color: '#94A89A'
        }}>
          <div>
            &copy; {new Date().getFullYear()} NexAuth Platform. All rights reserved. Not affiliated with Discord Inc.
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            <Link href="/terms" className="neo-footer-link">Privacy</Link>
            <Link href="/privacy" className="neo-footer-link">Terms</Link>
            <Link href="/status" className="neo-footer-link">Status</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
