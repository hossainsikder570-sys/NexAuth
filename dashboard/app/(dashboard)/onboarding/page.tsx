'use client';

import { useState } from 'react';
import { Shield, Plus, ArrowRight, Server } from 'lucide-react';
import { getBotInviteUrl } from '../../../lib/auth';

export default function OnboardingPage() {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: 'Add NexAuth to Your Server',
      description: 'Click the button below to invite the bot to your Discord server.',
      action: (
        <a href={getBotInviteUrl()} target="_blank" rel="noopener noreferrer">
          <button className="btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <Plus size={18} />
            Add to Discord
          </button>
        </a>
      )
    },
    {
      title: 'Configure Verification',
      description: 'Choose your verification method and configure settings.',
      action: (
        <button className="btn-primary" style={{ width: '100%' }} onClick={() => setStep(2)}>
          Configure Settings
        </button>
      )
    },
    {
      title: 'You\'re All Set!',
      description: 'Your server is ready for verification. Members can now use /verify to get started.',
      action: (
        <button className="btn-primary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          Go to Dashboard
          <ArrowRight size={18} />
        </button>
      )
    }
  ];

  const current = steps[step];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div className="glass-panel" style={{ maxWidth: 480, width: '100%', padding: '40px 32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 32 }}>
          <Server size={20} style={{ color: '#00c853' }} />
          <span style={{ fontSize: 14, color: 'rgba(255, 255, 255, 0.5)' }}>Step {step + 1} of 3</span>
        </div>

        <div style={{ marginBottom: 24 }}>
          <Shield size={36} style={{ color: '#00c853' }} />
        </div>

        <h2 style={{ fontSize: 22, fontWeight: 600, margin: '0 0 8px' }}>{current.title}</h2>
        <p style={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: 14, margin: '0 0 32px', lineHeight: 1.6 }}>{current.description}</p>

        {current.action}

        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 32 }}>
          {steps.map((_, i) => (
            <div key={i} style={{
              width: 8, height: 8, borderRadius: '50%',
              background: i === step ? '#00c853' : 'rgba(255, 255, 255, 0.15)',
              transition: 'background 0.3s'
            }} />
          ))}
        </div>
      </div>
    </div>
  );
}
