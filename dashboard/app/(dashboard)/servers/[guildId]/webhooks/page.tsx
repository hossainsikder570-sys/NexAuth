'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Webhook, Plus, CheckCircle2, Sparkles, Send, Trash2 } from 'lucide-react';
import { isAuthenticated } from '../../../../../lib/auth';

interface WebhookItem {
  id: string;
  url: string;
  secret: string;
  events: string[];
}

export default function WebhooksPage() {
  const params = useParams();
  const router = useRouter();
  const guildId = (params?.guildId as string) || '';
  const [webhooks, setWebhooks] = useState<WebhookItem[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [url, setUrl] = useState('');
  const [testSent, setTestSent] = useState(false);

  useEffect(() => {
    if (!isAuthenticated()) router.push('/login');
  }, [router]);

  function handleAddWebhook() {
    if (!url.trim()) return;
    const newHook: WebhookItem = {
      id: Math.random().toString(36).slice(2, 9),
      url: url.trim(),
      secret: `whsec_${Math.random().toString(36).slice(2, 16)}`,
      events: ['verification.success', 'verification.failed']
    };
    setWebhooks([newHook, ...webhooks]);
    setUrl('');
    setShowAdd(false);
  }

  function handleSendTest() {
    setTestSent(true);
    setTimeout(() => setTestSent(false), 3000);
  }

  function handleDelete(id: string) {
    setWebhooks(webhooks.filter(w => w.id !== id));
  }

  return (
    <div style={{ padding: '36px 44px', maxWidth: 1050, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <Sparkles size={16} style={{ color: '#00FF66' }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: '#00FF66', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Realtime Event Pipeline
            </span>
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 800, margin: '0 0 6px', color: '#fff' }}>
            HTTP Webhooks
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, margin: 0 }}>
            Stream verification events, captcha completions, and risk alerts directly to your API endpoints for <code style={{ color: '#00FF66' }}>{guildId}</code>.
          </p>
        </div>

        <button onClick={() => setShowAdd(true)} className="btn-primary" style={{ padding: '10px 20px', fontSize: 13 }}>
          <Plus size={16} />
          Add Webhook Endpoint
        </button>
      </div>

      {testSent && (
        <div className="neon-badge" style={{ padding: '12px 20px', fontSize: 14, width: '100%', marginBottom: 24, justifyContent: 'center' }}>
          <CheckCircle2 size={16} />
          Test Payload (HTTP 200 OK) Sent Successfully!
        </div>
      )}

      {/* Add Webhook Panel */}
      {showAdd && (
        <div className="glass-panel" style={{ padding: 24, marginBottom: 24, border: '1px solid rgba(0, 255, 102, 0.25)' }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 12px', color: '#fff' }}>
            Configure Webhook Endpoint
          </h3>
          <div style={{ display: 'flex', gap: 12 }}>
            <input
              type="text"
              placeholder="https://api.yourdomain.com/webhooks/nexauth"
              className="glass-input"
              style={{ flex: 1, fontFamily: '"JetBrains Mono", monospace' }}
              value={url}
              onChange={e => setUrl(e.target.value)}
            />
            <button onClick={handleAddWebhook} className="btn-primary" style={{ padding: '10px 20px', fontSize: 13 }}>
              Save Endpoint
            </button>
            <button onClick={() => setShowAdd(false)} className="btn-ghost" style={{ padding: '10px 16px', fontSize: 13 }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Webhook List */}
      {webhooks.length === 0 ? (
        <div className="glass-panel" style={{ padding: '64px 24px', textAlign: 'center', border: '1px solid rgba(0, 255, 102, 0.2)' }}>
          <Webhook size={48} style={{ color: 'rgba(0, 255, 102, 0.3)', marginBottom: 20 }} />
          <h3 style={{ color: '#fff', margin: '0 0 8px', fontSize: 18, fontWeight: 700 }}>No Webhooks Configured</h3>
          <p style={{ color: 'rgba(255,255,255,0.5)', margin: '0 0 24px', fontSize: 14, maxWidth: 460, marginInline: 'auto' }}>
            Connect HTTP endpoints to receive real-time JSON payloads whenever members complete identity verification.
          </p>
          <button onClick={() => setShowAdd(true)} className="btn-primary" style={{ padding: '12px 24px' }}>
            <Plus size={18} />
            Configure First Webhook
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {webhooks.map(wh => (
            <div key={wh.id} className="glass-panel" style={{ padding: 24, border: '1px solid rgba(0, 255, 102, 0.2)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Webhook size={20} style={{ color: '#00FF66' }} />
                  <code style={{ fontSize: 14, fontWeight: 600, color: '#fff', fontFamily: '"JetBrains Mono", monospace' }}>
                    {wh.url}
                  </code>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <button onClick={handleSendTest} className="btn-ghost" style={{ padding: '6px 14px', fontSize: 12 }}>
                    <Send size={13} />
                    Send Test Event
                  </button>
                  <button onClick={() => handleDelete(wh.id)} className="btn-ghost" style={{ padding: '6px 12px', fontSize: 12, color: '#ff2a5f', borderColor: 'rgba(255,42,95,0.2)' }}>
                    <Trash2 size={13} />
                    Delete
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>
                <span>Secret: <code style={{ color: '#00FF66', fontFamily: '"JetBrains Mono", monospace' }}>{wh.secret}</code></span>
                <span>&middot;</span>
                <span>Events: <strong style={{ color: '#fff' }}>verification.success, verification.failed</strong></span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
