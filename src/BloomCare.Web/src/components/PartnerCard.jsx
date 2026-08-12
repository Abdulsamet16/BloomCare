import React, { useState } from 'react';
import { HeartHandshake, Copy, Check, Users, Sparkles } from 'lucide-react';
import { api } from '../services/api';

export default function PartnerCard({ user, partnerSummary, onRefresh }) {
  const [partnerCodeInput, setPartnerCodeInput] = useState('');
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCopyCode = () => {
    if (user?.partnerCode) {
      navigator.clipboard.writeText(user.partnerCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePair = async () => {
    if (!partnerCodeInput.trim()) return;
    setLoading(true);
    try {
      const res = await api.pairPartner(partnerCodeInput.trim());
      alert(res.message);
      onRefresh();
      setPartnerCodeInput('');
    } catch (e) {
      alert(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card">
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
        <HeartHandshake size={22} color="var(--accent-pink)" />
        <h3 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)' }}>
          İlişki Modu & Partner Eşleştirme 💖
        </h3>
      </div>

      {partnerSummary?.hasPartner ? (
        <div style={{
          background: 'var(--soft-pink)',
          borderRadius: '16px',
          padding: '16px',
          textAlign: 'center',
          border: '1px solid rgba(255, 83, 123, 0.2)'
        }}>
          <div style={{ fontSize: '24px', marginBottom: '4px' }}>💕</div>
          <h4 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--accent-pink)' }}>
            {partnerSummary.partnerName} ile Bağlantı Kuruldu
          </h4>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
            {partnerSummary.statusNote}
          </p>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '8px' }}>
            🍫 Çikolata Hatırlatması: {partnerSummary.remindChocolate ? 'Aktif' : 'Pasif'}
          </div>
        </div>
      ) : (
        <div>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '14px', lineHeight: '1.5' }}>
            Partnerini davet ederek adet ve PMS dönemlerinde onun seni daha iyi anlamasını ve destek olmasını sağlayabilirsin. Özel sağlık detayların asla paylaşılmaz.
          </p>

          {/* User's Own Code */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'var(--soft-pink)',
            padding: '10px 14px',
            borderRadius: '12px',
            marginBottom: '14px'
          }}>
            <div>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Senin Partner Kodun:</span>
              <strong style={{ fontSize: '16px', color: 'var(--accent-pink)', letterSpacing: '1px' }}>
                {user?.partnerCode || 'LOVE2026'}
              </strong>
            </div>
            <button onClick={handleCopyCode} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '12px' }}>
              {copied ? <Check size={14} color="#4caf50" /> : <Copy size={14} />} Kopyala
            </button>
          </div>

          {/* Pair Form */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <input 
              type="text" 
              placeholder="Partnerinin Kodunu Gir..."
              value={partnerCodeInput}
              onChange={(e) => setPartnerCodeInput(e.target.value)}
              style={{
                flex: 1,
                padding: '10px 14px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 83, 123, 0.25)',
                background: 'var(--bg-secondary)',
                color: 'var(--text-main)',
                fontSize: '14px'
              }}
            />
            <button onClick={handlePair} disabled={loading} className="btn-pink" style={{ padding: '10px 18px', fontSize: '13px' }}>
              {loading ? '...' : 'Eşleştir 💕'}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
