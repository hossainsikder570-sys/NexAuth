import Link from 'next/link';
import { Shield, ArrowLeft, LayoutDashboard } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      background: '#0A0E0B'
    }}>
      <div className="neo-card" style={{
        maxWidth: 500,
        width: '100%',
        padding: '52px 40px',
        textAlign: 'center',
        background: '#121F16',
        borderColor: '#A3E635',
        boxShadow: '6px 6px 0px #000000'
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: '#A3E635', border: '2px solid #0A0E0B',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '3px 3px 0px #000000'
          }}>
            <Shield size={32} style={{ color: '#0A0E0B' }} />
          </div>
        </div>

        <div className="neo-badge" style={{ marginBottom: 16 }}>
          404 &middot; ROUTE NOT FOUND
        </div>

        <h1 className="serif-heading" style={{
          fontSize: 36,
          fontWeight: 800,
          margin: '0 0 12px',
          color: '#F4F8F5'
        }}>
          Gateway Route Missing
        </h1>

        <p style={{
          color: '#94A89A',
          fontSize: 15,
          margin: '0 0 36px',
          lineHeight: 1.6
        }}>
          The server console, verification portal, or endpoint route you requested does not exist or has been relocated.
        </p>

        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/servers" style={{ textDecoration: 'none' }}>
            <button className="neo-btn-lime" style={{ padding: '12px 24px', fontSize: 14 }}>
              <LayoutDashboard size={16} />
              Server Consoles
            </button>
          </Link>

          <Link href="/" style={{ textDecoration: 'none' }}>
            <button className="neo-btn-ghost" style={{ padding: '12px 24px', fontSize: 14 }}>
              <ArrowLeft size={16} />
              Home Page
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
