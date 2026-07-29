'use client';

import { Shield, RefreshCw, AlertTriangle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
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
        maxWidth: 520,
        width: '100%',
        padding: '52px 40px',
        textAlign: 'center',
        background: '#121F16',
        borderColor: '#FF4D4D',
        boxShadow: '6px 6px 0px #000000'
      }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: '#FF4D4D', border: '2px solid #0A0E0B',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '3px 3px 0px #000000'
          }}>
            <AlertTriangle size={32} style={{ color: '#FFFFFF' }} />
          </div>
        </div>

        <div className="neo-badge" style={{ background: '#FF4D4D', color: '#FFFFFF', marginBottom: 16 }}>
          500 &middot; SYSTEM DISRUPTION
        </div>

        <h2 className="serif-heading" style={{
          fontSize: 32,
          fontWeight: 800,
          margin: '0 0 12px',
          color: '#F4F8F5'
        }}>
          System Disruption Detected
        </h2>

        <p style={{
          color: '#94A89A',
          fontSize: 15,
          margin: '0 0 28px',
          lineHeight: 1.6
        }}>
          {error?.message || 'An unexpected API communication error occurred. Please verify backend API connectivity.'}
        </p>

        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={reset}
            className="neo-btn-lime"
            style={{ padding: '12px 24px', fontSize: 14 }}
          >
            <RefreshCw size={16} />
            Retry Request
          </button>

          <Link href="/" style={{ textDecoration: 'none' }}>
            <button className="neo-btn-ghost" style={{ padding: '12px 24px', fontSize: 14 }}>
              <ArrowLeft size={16} />
              Return Home
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
