'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Shield, ArrowRight, Play, ExternalLink, Verified, BadgeCheck, Lock,
  Sparkles, CheckCircle2, ChevronDown, Activity, Key, Globe, LayoutDashboard, ArrowUpRight,
  Flame, Gem, Zap, Layers, Cpu
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { getDiscordLoginUrl, getBotInviteUrl, isAuthenticated } from '../../lib/auth';
import PublicNavbar from '../../components/PublicNavbar';
import PublicFooter from '../../components/PublicFooter';

export default function HomePage() {
  const router = useRouter();
  const [authed, setAuthed] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    setAuthed(isAuthenticated());
  }, []);

  const marqueeItems = [
    { label: 'DISCORD COMMUNITIES', icon: Flame, color: '#FF4D4D' },
    { label: 'NEXAUTH GATEWAY', icon: Shield, color: '#A3E635' },
    { label: 'GAMING GUILDS', icon: Gem, color: '#00FF66' },
    { label: 'WEB3 DAOS', icon: Zap, color: '#FFD700' },
    { label: 'NFT PROJECTS', icon: Layers, color: '#A3E635' },
    { label: 'ENTERPRISE SERVERS', icon: Cpu, color: '#FF4D4D' },
    { label: 'GLOBAL NETWORKS', icon: Globe, color: '#00FF66' },
  ];

  const features = [
    {
      title: 'Multi-Method Verification',
      desc: 'Single-click button verification, visual captchas, math puzzles, and multi-step OAuth2 identity checks.'
    },
    {
      title: 'Cross-Server Passport System',
      desc: 'Recognizes previously verified users across the network with real-time IP risk scoring and bot detection.'
    },
    {
      title: 'Automated Role Assignment',
      desc: 'Instantly grants verified member roles and removes unverified restriction roles without manual admin intervention.'
    },
    {
      title: 'Real-Time Telemetry & Logs',
      desc: 'Complete audit trail of every verification attempt, failed captchas, IP geographical traces, and risk scores.'
    },
    {
      title: 'Developer REST API',
      desc: 'Programmatically query user verification status, issue temporary verification tokens, or force re-verification.'
    },
    {
      title: 'Custom Webhooks & Events',
      desc: 'Stream live verification events to your internal backend servers or Discord notification log channels.'
    }
  ];

  const faqs = [
    {
      q: 'How does NexAuth protect my Discord server from alt accounts and raid bots?',
      a: 'NexAuth combines OAuth2 identity verification with browser fingerprinting and IP risk scoring. If an account is flagged as suspicious or a freshly created alt, it enforces multi-step verification before assigning member roles.'
    },
    {
      q: 'Do users need to install any apps or software to verify?',
      a: 'No. Users simply click the "Verify" button on your Discord server embed, which opens a secure web portal in their browser to complete the verification in seconds.'
    },
    {
      q: 'Can I customize the verification message embed and portal branding?',
      a: 'Yes! NexAuth includes a full Embed Builder and Custom Branding module in your server dashboard where you can customize embed titles, descriptions, colors, logos, and custom domain themes.'
    },
    {
      q: 'Is NexAuth compliant with Discord Developer Terms of Service?',
      a: 'Absolutely. NexAuth operates strictly within Discord official API guidelines and OAuth2 specification, guaranteeing full compliance and security for server owners.'
    }
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#0A0E0B' }}>
      <PublicNavbar />

      {/* Hero Section */}
      <section style={{ padding: '76px 24px 60px', position: 'relative' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          <div style={{ marginBottom: 18 }}>
            <span className="neo-badge">
              <Sparkles size={13} />
              DISCORD BOT SECURITY ENGINE
            </span>
          </div>

          <div style={{ marginBottom: 28 }}>
            <h1 className="serif-heading" style={{
              fontSize: 'clamp(44px, 7vw, 84px)', fontWeight: 800,
              lineHeight: 1.02, margin: 0, color: '#F4F8F5', letterSpacing: '-1.5px'
            }}>
              Secure your server <br />
              with <span style={{
                background: '#A3E635', color: '#0A0E0B', padding: '0 16px', borderRadius: 20,
                border: '2px solid #0A0E0B', boxShadow: '4px 4px 0px #000000', display: 'inline-block'
              }}>unbypassable</span> verification.
            </h1>
          </div>

          <p style={{
            fontSize: 'clamp(16px, 2vw, 19px)', color: '#94A89A',
            maxWidth: 620, margin: '0 0 38px', lineHeight: 1.6, fontWeight: 500
          }}>
            NexAuth protects your Discord community with automated OAuth2 identity verification, cross-server passports, anti-raid gates, and real-time risk evaluation.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 56, flexWrap: 'wrap' }}>
            <a href={getBotInviteUrl()} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
              <button className="neo-btn-lime" style={{ padding: '14px 32px', fontSize: 15 }}>
                <Play size={16} style={{ fill: '#0A0E0B', color: '#0A0E0B' }} />
                ADD TO DISCORD
              </button>
            </a>

            <button
              onClick={() => router.push('/servers')}
              className="neo-btn-ghost"
              style={{ padding: '14px 32px', fontSize: 15 }}
            >
              SERVER CONSOLES
            </button>
          </div>

          {/* 3-Column Dark Neobrutalist Metrics Box */}
          <div className="neo-card" style={{ padding: '38px 40px', background: '#121F16', borderColor: '#A3E635' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 32 }}>
              <div>
                <div className="serif-heading" style={{ fontSize: 56, fontWeight: 800, color: '#A3E635', lineHeight: 1 }}>
                  100%
                </div>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#F4F8F5', textTransform: 'uppercase', marginTop: 10, letterSpacing: '0.5px' }}>
                  Guaranteed Gate Uptime
                </div>
                <p style={{ fontSize: 13, color: '#94A89A', marginTop: 6, lineHeight: 1.5 }}>
                  Every new member joining your server gets authenticated instantly.
                </p>
              </div>

              <div style={{ borderLeft: '2px solid #1E3524', paddingLeft: 28 }}>
                <div className="serif-heading" style={{ fontSize: 56, fontWeight: 800, color: '#F4F8F5', lineHeight: 1 }}>
                  2.4M+
                </div>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#F4F8F5', textTransform: 'uppercase', marginTop: 10, letterSpacing: '0.5px' }}>
                  Verifications Processed
                </div>
                <p style={{ fontSize: 13, color: '#94A89A', marginTop: 6, lineHeight: 1.5 }}>
                  High throughput verification engine handling 10,000 requests/sec.
                </p>
              </div>

              <div style={{ borderLeft: '2px solid #1E3524', paddingLeft: 28 }}>
                <div className="serif-heading" style={{ fontSize: 56, fontWeight: 800, color: '#A3E635', lineHeight: 1 }}>
                  &infin;
                </div>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#F4F8F5', textTransform: 'uppercase', marginTop: 10, letterSpacing: '0.5px' }}>
                  Unbypassable Security
                </div>
                <p style={{ fontSize: 13, color: '#94A89A', marginTop: 6, lineHeight: 1.5 }}>
                  Multi-step OAuth checks and browser fingerprinting stop raid bots cold.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Continuously Moving Animated Marquee Banner */}
      <section style={{ padding: '24px 0', borderTop: '2px solid #1E3524', borderBottom: '2px solid #1E3524', background: '#121F16', overflow: 'hidden' }}>
        <div style={{ width: '100%', overflow: 'hidden' }}>
          <div className="animate-marquee" style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
            {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, index) => {
              const IconComp = item.icon;
              return (
                <div
                  key={index}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 10,
                    padding: '8px 20px', borderRadius: 9999,
                    background: '#0A0E0B', border: '2px solid #1E3524',
                    boxShadow: '2px 2px 0px #000000', flexShrink: 0
                  }}
                >
                  <IconComp size={18} style={{ color: item.color }} />
                  <span className="serif-heading" style={{ fontSize: 15, fontWeight: 800, color: '#F4F8F5', letterSpacing: '0.5px' }}>
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Security Features Grid */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="neo-badge" style={{ marginBottom: 12 }}>
              DISCORD SECURITY CAPABILITIES
            </span>
            <h2 className="serif-heading" style={{ fontSize: 42, fontWeight: 800, color: '#F4F8F5', margin: '8px 0 0' }}>
              Everything needed to protect your server
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28 }}>
            {features.map((item, idx) => (
              <div key={item.title} className="neo-card" style={{ padding: 32 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: '50%', background: '#A3E635',
                    border: '2px solid #0A0E0B', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontWeight: 800, fontSize: 14, color: '#0A0E0B'
                  }}>
                    0{idx + 1}
                  </div>
                  <ArrowUpRight size={20} style={{ color: '#A3E635' }} />
                </div>
                <h3 className="serif-heading" style={{ fontSize: 22, fontWeight: 700, color: '#F4F8F5', margin: '0 0 10px' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: 14, color: '#94A89A', lineHeight: 1.6, margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{ padding: '80px 24px', background: '#121F16', borderTop: '2px solid #1E3524' }}>
        <div style={{ maxWidth: 850, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="neo-badge" style={{ marginBottom: 12 }}>
              SECURITY FAQ
            </span>
            <h2 className="serif-heading" style={{ fontSize: 40, fontWeight: 800, color: '#F4F8F5', margin: 0 }}>
              Frequently Asked Questions
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.q}
                  className="neo-card"
                  onClick={() => setOpenFaq(isOpen ? null : index)}
                  style={{
                    padding: '24px 28px', cursor: 'pointer',
                    borderColor: isOpen ? '#A3E635' : '#1E3524',
                    background: isOpen ? '#182B1E' : '#121F16',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
                    <h3 className="serif-heading" style={{ fontSize: 20, fontWeight: 700, color: isOpen ? '#A3E635' : '#F4F8F5', margin: 0 }}>
                      {faq.q}
                    </h3>
                    <div style={{
                      width: 32, height: 32, borderRadius: '50%', border: '2px solid #A3E635',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0A0E0B'
                    }}>
                      <ChevronDown size={18} style={{ color: '#A3E635', transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                    </div>
                  </div>

                  {isOpen && (
                    <p style={{ marginTop: 14, fontSize: 15, color: '#94A89A', lineHeight: 1.6, margin: '14px 0 0', fontWeight: 500 }}>
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call To Action Banner */}
      <section style={{ padding: '80px 24px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div className="neo-card-lime" style={{ padding: '60px 48px', textAlign: 'center' }}>
            <h2 className="serif-heading" style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, color: '#0A0E0B', margin: '0 0 16px' }}>
              Ready to secure your Discord community?
            </h2>
            <p style={{ fontSize: 18, color: '#0A0E0B', maxWidth: 540, margin: '0 auto 32px', fontWeight: 600 }}>
              Deploy NexAuth unbypassable verification gates to your Discord server in under 2 minutes.
            </p>
            <a href={getBotInviteUrl()} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
              <button className="neo-btn-lime" style={{ background: '#0A0E0B', color: '#A3E635', padding: '16px 36px', fontSize: 16 }}>
                ADD TO DISCORD
              </button>
            </a>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
