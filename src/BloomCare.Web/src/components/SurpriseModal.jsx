import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, X } from 'lucide-react';

export default function SurpriseModal({ surprise, onClose }) {
  useEffect(() => {
    if (surprise) {
      // Launch colorful heart confetti explosion!
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#ff537b', '#ff8da1', '#ffe6ee', '#ba68c8']
        });
      } catch (e) {}
    }
  }, [surprise]);

  if (!surprise) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0, 0, 0, 0.55)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      padding: '20px'
    }}>
      <div className="glass-card modal-animate" style={{
        maxWidth: '460px',
        width: '100%',
        textAlign: 'center',
        position: 'relative',
        background: 'linear-gradient(145deg, var(--glass-bg) 0%, rgba(255, 230, 238, 0.9) 100%)',
        border: '2px solid rgba(255, 83, 123, 0.3)',
        padding: '36px 28px'
      }}>
        
        {/* Floating Heart Icon Badge */}
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #ff537b 0%, #ff8da1 100%)',
          margin: '-60px auto 20px auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 10px 25px rgba(255, 83, 123, 0.45)',
          border: '4px solid #ffffff'
        }}>
          <span style={{ fontSize: '32px' }}>{surprise.iconEmoji || '❤️'}</span>
        </div>

        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-muted)'
          }}
        >
          <X size={20} />
        </button>

        {/* Sender Title */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', marginBottom: '8px' }}>
          <Sparkles size={18} color="#ff537b" />
          <h3 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--accent-pink)' }}>
            {surprise.senderTitle || 'Sana Bir Sürpriz Var!'}
          </h3>
          <Sparkles size={18} color="#ff537b" />
        </div>

        {/* Message Body */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.65)',
          borderRadius: '16px',
          padding: '20px',
          margin: '16px 0 24px 0',
          border: '1px solid rgba(255, 83, 123, 0.2)',
          fontSize: '16px',
          lineHeight: '1.6',
          color: '#2d1f2d',
          fontWeight: '500',
          boxShadow: 'inset 0 2px 6px rgba(255, 83, 123, 0.05)'
        }}>
          "{surprise.messageText}"
        </div>

        <button onClick={onClose} className="btn-pink" style={{ width: '100%', justifyContent: 'center', fontSize: '16px' }}>
          <Heart size={18} fill="#ffffff" /> Teşekkür Et & Kapat ❤️
        </button>

      </div>
    </div>
  );
}
