'use client';

import PublicNavbar from '../../../components/PublicNavbar';
import PublicFooter from '../../../components/PublicFooter';
import { Lock, Shield, CheckCircle2 } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-primary)' }}>
      <PublicNavbar />

      <main style={{ flex: 1, padding: '60px 24px' }}>
        <div style={{ maxWidth: 850, margin: '0 auto' }}>
          <div className="glass-panel" style={{ padding: '40px 48px', border: '1px solid rgba(0, 255, 102, 0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <Lock size={28} style={{ color: '#00FF66' }} />
              <h1 style={{ fontSize: 32, fontWeight: 800, color: '#fff', margin: 0 }}>
                Privacy Policy
              </h1>
            </div>

            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13, fontFamily: '"JetBrains Mono", monospace', marginBottom: 32 }}>
              Last Updated: July 29, 2026 &middot; Data Protection & Minimization Notice
            </p>

            <div style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, fontSize: 15, display: 'flex', flexDirection: 'column', gap: 24 }}>
              <section>
                <h2 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 8 }}>1. Data We Collect</h2>
                <p style={{ margin: 0 }}>
                  NexAuth collects only minimal data necessary to provide identity verification services:
                </p>
                <ul style={{ paddingLeft: 20, marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <li>Discord User ID, Username, and Avatar hash (via official OAuth2 scope)</li>
                  <li>Discord Guild (Server) IDs and permission flags</li>
                  <li>Hashed IP addresses and risk analysis scores for anti-alt detection</li>
                  <li>Verification timestamps and log history</li>
                </ul>
              </section>

              <section>
                <h2 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 8 }}>2. How We Use Data</h2>
                <p style={{ margin: 0 }}>
                  Collected data is strictly used for authenticating users, granting verified Discord roles, computing cross-server passport risk scores, and generating security audit logs for server administrators. We never sell or share user data with third-party advertisers.
                </p>
              </section>

              <section>
                <h2 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 8 }}>3. Security & Data Retention</h2>
                <p style={{ margin: 0 }}>
                  All IP addresses are stored using salted cryptographic hashes. Verification tokens expire automatically within 10 minutes. Verification audit logs are retained for 30 days before automatic purge.
                </p>
              </section>

              <section>
                <h2 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 8 }}>4. Data Deletion & Removal</h2>
                <p style={{ margin: 0 }}>
                  Users may request full deletion of their verification passport data and logs at any time by contacting server administrators or disconnecting the NexAuth Discord OAuth app from their Discord Account Settings.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
