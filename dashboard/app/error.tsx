'use client';

import { Shield, RefreshCw } from 'lucide-react';

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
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
          <Shield size={48} style={{ color: '#ff1744' }} />
        </div>

        <h2 style={{
          fontSize: 22,
          fontWeight: 600,
          margin: '0 0 8px',
          color: '#ff1744'
        }}>
          Something went wrong
        </h2>

        <p style={{
          color: 'rgba(255, 255, 255, 0.4)',
          fontSize: 14,
          margin: '0 0 32px',
          lineHeight: 1.6
        }}>
          {error?.message || 'An unexpected error occurred. Please try again.'}
        </p>

        <button
          onClick={reset}
          style={{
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
            fontSize: 14
          }}
        >
          <RefreshCw size={16} />
          Try Again
        </button>
      </div>
    </div>
  );
}
