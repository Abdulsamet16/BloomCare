import React from 'react';
import { Sparkles, ShieldAlert } from 'lucide-react';

export default function AiAdviceCard({ prediction }) {
  if (!prediction) return null;

  return (
    <div className="glass-card" style={{
      background: 'linear-gradient(135deg, var(--glass-bg) 0%, rgba(255, 230, 238, 0.6) 100%)',
      border: '1px solid rgba(255, 83, 123, 0.3)'
    }}>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
        <div style={{
          padding: '8px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #ff537b 0%, #ff8da1 100%)',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Sparkles size={18} />
        </div>
        <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--accent-pink)' }}>
          {prediction.aiAdviceTitle || 'Yapay Zeka Öz Bakım Önerisi'}
        </h3>
      </div>

      <p style={{ fontSize: '14px', lineHeight: '1.6', color: 'var(--text-main)', marginBottom: '16px', fontWeight: '500' }}>
        {prediction.aiAdviceBody}
      </p>

      {/* Medical Disclaimer */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '8px',
        background: 'rgba(255, 255, 255, 0.5)',
        padding: '10px 14px',
        borderRadius: '12px',
        fontSize: '11px',
        color: 'var(--text-muted)',
        border: '1px dashed rgba(255, 83, 123, 0.25)'
      }}>
        <ShieldAlert size={16} color="var(--accent-pink)" style={{ flexShrink: 0, marginTop: '2px' }} />
        <span>{prediction.medicalDisclaimer}</span>
      </div>

    </div>
  );
}
