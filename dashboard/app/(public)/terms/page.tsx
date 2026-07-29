'use client';

import PublicNavbar from '../../../components/PublicNavbar';
import PublicFooter from '../../../components/PublicFooter';
import { FileText, Shield, CheckCircle2 } from 'lucide-react';

export default function TermsPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-primary)' }}>
      <PublicNavbar />

      <main style={{ flex: 1, padding: '60px 24px' }}>
        <div style={{ maxWidth: 850, margin: '0 auto' }}>
          <div className="glass-panel" style={{ padding: '40px 48px', border: '1px solid rgba(0, 255, 102, 0.2)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <FileText size={28} style={{ color: '#00FF66' }} />
              <h1 style={{ fontSize: 32, fontWeight: 800, color: '#fff', margin: 0 }}>
                Terms of Service
              </h1>
            </div>

            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13, fontFamily: '"JetBrains Mono", monospace', marginBottom: 32 }}>
              Last Updated: July 29, 2026 &middot; Version 2.0
            </p>

            <div style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, fontSize: 15, display: 'flex', flexDirection: 'column', gap: 24 }}>
              <section>
                <h2 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 8 }}>1. Agreement to Terms</h2>
                <p style={{ margin: 0 }}>
                  By installing, accessing, or using the NexAuth Discord Bot, Web Dashboard, or Verification REST API, you agree to be bound by these Terms of Service. If you do not agree to these terms, do not install or use the platform.
                </p>
              </section>

              <section>
                <h2 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 8 }}>2. Service Description & Bot Permissions</h2>
                <p style={{ margin: 0 }}>
                  NexAuth provides automated member verification, role assignment, and identity verification services for Discord servers. Server administrators must ensure they have proper authority to invite the bot and grant required permissions (e.g. Manage Roles, View Channels).
                </p>
              </section>

              <section>
                <h2 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 8 }}>3. Acceptable Use Policy</h2>
                <p style={{ margin: 0 }}>
                  You agree not to use NexAuth for any illegal activities, malicious raid orchestration, phishing, credential harvesting, or circumventing Discord's official Terms of Service or Community Guidelines.
                </p>
              </section>

              <section>
                <h2 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 8 }}>4. API & Rate Limits</h2>
                <p style={{ margin: 0 }}>
                  API key holders must adhere to rate limits established per server tier. Abuse, automated scraping, or attempts to disrupt service infrastructure will result in immediate API token revocation and IP ban.
                </p>
              </section>

              <section>
                <h2 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 8 }}>5. Limitation of Liability</h2>
                <p style={{ margin: 0 }}>
                  NexAuth is provided "AS IS" without warranties of any kind. Under no circumstances shall NexAuth or its developers be liable for server downtime, loss of data, or Discord account actions resulting from third-party misuse.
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
