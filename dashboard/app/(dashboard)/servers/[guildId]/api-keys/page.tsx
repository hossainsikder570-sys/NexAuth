'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Key, Plus, Copy, CheckCircle2, Shield, Sparkles, Trash2 } from 'lucide-react';
import { isAuthenticated } from '../../../../../lib/auth';

interface ApiKeyItem {
  id: string;
  name: string;
  keyPrefix: string;
  createdAt: string;
}

export default function ApiKeysPage() {
  const params = useParams();
  const router = useRouter();
  const guildId = (params?.guildId as string) || '';
  const [keys, setKeys] = useState<ApiKeyItem[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [keyName, setKeyName] = useState('');
  const [newCreatedToken, setNewCreatedToken] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated()) router.push('/login');
  }, [router]);

  function handleCreateKey() {
    if (!keyName.trim()) return;
    const mockId = Math.random().toString(36).slice(2, 9);
    const mockToken = `nx_live_${Math.random().toString(36).slice(2, 16)}${Math.random().toString(36).slice(2, 16)}`;
    const newKey: ApiKeyItem = {
      id: mockId,
      name: keyName,
      keyPrefix: mockToken.slice(0, 12) + '...',
      createdAt: new Date().toISOString()
    };
    setKeys([newKey, ...keys]);
    setNewCreatedToken(mockToken);
    setKeyName('');
    setShowCreate(false);
  }

  function handleCopy(text: string, id: string) {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  }

  function handleDelete(id: string) {
    setKeys(keys.filter(k => k.id !== id));
  }

  return (
    <div style={{ padding: '36px 44px', maxWidth: 1050, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <Sparkles size={16} style={{ color: '#00FF66' }} />
            <span style={{ fontSize: 12, fontWeight: 700, color: '#00FF66', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Developer API Access
            </span>
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 800, margin: '0 0 6px', color: '#fff' }}>
            API Secret Tokens
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, margin: 0 }}>
            Manage REST tokens for programmatic server verification queries and integrations for <code style={{ color: '#00FF66' }}>{guildId}</code>.
          </p>
        </div>

        <button onClick={() => setShowCreate(true)} className="btn-primary" style={{ padding: '10px 20px', fontSize: 13 }}>
          <Plus size={16} />
          Create API Token
        </button>
      </div>

      {/* New Created Banner */}
      {newCreatedToken && (
        <div className="glass-panel" style={{ padding: 24, marginBottom: 24, border: '1px solid #00FF66', background: 'rgba(0, 255, 102, 0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#00FF66', fontWeight: 700, marginBottom: 8 }}>
            <CheckCircle2 size={18} />
            Secret API Token Generated (Copy Now)
          </div>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', margin: '0 0 12px' }}>
            This token will not be displayed again. Make sure to store it securely in your server environment variables.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <code style={{ flex: 1, padding: '10px 14px', background: 'rgba(0,0,0,0.5)', borderRadius: 8, border: '1px solid rgba(0, 255, 102, 0.3)', color: '#00FF66', fontFamily: '"JetBrains Mono", monospace', fontSize: 13 }}>
              {newCreatedToken}
            </code>
            <button
              onClick={() => handleCopy(newCreatedToken, 'new_token')}
              className="btn-ghost"
              style={{ fontSize: 13, padding: '10px 16px' }}
            >
              {copiedId === 'new_token' ? <CheckCircle2 size={16} style={{ color: '#00FF66' }} /> : <Copy size={16} />}
              {copiedId === 'new_token' ? 'Copied!' : 'Copy Token'}
            </button>
          </div>
        </div>
      )}

      {/* Modal / Create form */}
      {showCreate && (
        <div className="glass-panel" style={{ padding: 24, marginBottom: 24, border: '1px solid rgba(0, 255, 102, 0.25)' }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 12px', color: '#fff' }}>
            Create New API Token
          </h3>
          <div style={{ display: 'flex', gap: 12 }}>
            <input
              type="text"
              placeholder="e.g. Production Verification Bot Service"
              className="glass-input"
              style={{ flex: 1 }}
              value={keyName}
              onChange={e => setKeyName(e.target.value)}
            />
            <button onClick={handleCreateKey} className="btn-primary" style={{ padding: '10px 20px', fontSize: 13 }}>
              Generate Key
            </button>
            <button onClick={() => setShowCreate(false)} className="btn-ghost" style={{ padding: '10px 16px', fontSize: 13 }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Keys List */}
      {keys.length === 0 ? (
        <div className="glass-panel" style={{ padding: '64px 24px', textAlign: 'center', border: '1px solid rgba(0, 255, 102, 0.2)' }}>
          <Key size={48} style={{ color: 'rgba(0, 255, 102, 0.3)', marginBottom: 20 }} />
          <h3 style={{ color: '#fff', margin: '0 0 8px', fontSize: 18, fontWeight: 700 }}>No API Keys Created</h3>
          <p style={{ color: 'rgba(255,255,255,0.5)', margin: '0 0 24px', fontSize: 14, maxWidth: 460, marginInline: 'auto' }}>
            Generate REST API tokens to query member passports and trigger programmatic verification routines.
          </p>
          <button onClick={() => setShowCreate(true)} className="btn-primary" style={{ padding: '12px 24px' }}>
            <Plus size={18} />
            Create Your First API Token
          </button>
        </div>
      ) : (
        <div className="glass-panel" style={{ overflow: 'hidden', border: '1px solid rgba(0, 255, 102, 0.2)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ color: 'rgba(255,255,255,0.4)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.8px', background: 'rgba(0,0,0,0.3)' }}>
                <th style={{ textAlign: 'left', padding: '14px 18px', borderBottom: '1px solid rgba(0, 255, 102, 0.12)' }}>Token Label</th>
                <th style={{ textAlign: 'left', padding: '14px 18px', borderBottom: '1px solid rgba(0, 255, 102, 0.12)' }}>Prefix</th>
                <th style={{ textAlign: 'left', padding: '14px 18px', borderBottom: '1px solid rgba(0, 255, 102, 0.12)' }}>Created At</th>
                <th style={{ textAlign: 'right', padding: '14px 18px', borderBottom: '1px solid rgba(0, 255, 102, 0.12)' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {keys.map(k => (
                <tr key={k.id} style={{ fontSize: 14, borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <td style={{ padding: '16px 18px', fontWeight: 600, color: '#fff' }}>
                    {k.name}
                  </td>
                  <td style={{ padding: '16px 18px', fontFamily: '"JetBrains Mono", monospace', fontSize: 13, color: '#00FF66' }}>
                    {k.keyPrefix}
                  </td>
                  <td style={{ padding: '16px 18px', fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
                    {new Date(k.createdAt).toLocaleDateString()}
                  </td>
                  <td style={{ padding: '16px 18px', textAlign: 'right' }}>
                    <button
                      onClick={() => handleDelete(k.id)}
                      className="btn-ghost"
                      style={{ padding: '6px 12px', fontSize: 12, color: '#ff2a5f', borderColor: 'rgba(255,42,95,0.2)' }}
                    >
                      <Trash2 size={14} />
                      Revoke Token
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
