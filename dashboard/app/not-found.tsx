import Link from 'next/link';
import { Shield, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20,
      background: '#05070a'
    }}>
      <div style={{
        maxWidth: 420,
        width: '100%',
        padding: '48px 36px',
        textAlign: 'center',
        background: 'rgba(255, 255, 255, 0.03)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: 16,
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)'
      }}>
        <div style={{ marginBottom: 20 }}>
          <Shield size={48} style={{ color: 'rgba(255, 255, 255, 0.15)' }} />
        </div>

        <h1 style={{
          fontSize: 64,
          fontWeight: 700,
          margin: '0 0 4px',
          background: 'linear-gradient(135deg, rgba(255,255,255,0.3), rgba(255,255,255,0.1))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          404
        </h1>

        <p style={{
          color: 'rgba(255, 255, 255, 0.4)',
          fontSize: 15,
          margin: '0 0 32px',
          lineHeight: 1.6
        }}>
          This page does not exist or has been moved.
        </p>

        <Link href="/" style={{ textDecoration: 'none' }}>
          <button style={{
            background: '#00c853',
            color: '#000',
            fontWeight: 600,
            padding: '10px 24px',
            borderRadius: 8,
            border: 'none',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            fontSize: 14,
            transition: 'all 0.2s'
          }}>
            <ArrowLeft size={16} />
            Go Home
          </button>
        </Link>
      </div>
    </div>
  );
}
