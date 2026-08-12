import React from 'react';
import { Calendar, Heart, Sparkles, Droplets, Plus } from 'lucide-react';

export default function CycleRingCard({ prediction, onOpenLogModal, lang }) {
  if (!prediction) return null;

  const {
    currentCycleDay,
    daysUntilNextPeriod,
    daysUntilOvulation,
    phaseDisplayName,
    phaseDescription,
    currentPhase
  } = prediction;

  const getBadgeClass = (phase) => {
    switch (phase) {
      case 1: return 'badge-period';
      case 3: return 'badge-fertile';
      case 4: return 'badge-ovulation';
      case 6: return 'badge-pms';
      default: return 'badge-follicular';
    }
  };

  return (
    <div className="glass-card" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      
      {/* Top Header Phase */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <span className={`badge ${getBadgeClass(currentPhase)}`} style={{ fontSize: '13px', padding: '6px 16px' }}>
          ✨ {phaseDisplayName}
        </span>
        <button onClick={onOpenLogModal} className="btn-secondary" style={{ fontSize: '12px', padding: '6px 14px' }}>
          <Plus size={14} /> {lang === 'tr' ? 'Kayıt Ekle' : 'Add Log'}
        </button>
      </div>

      {/* SVG Ring Progress */}
      <div style={{ position: 'relative', width: '210px', height: '210px', margin: '10px auto' }}>
        <svg width="210" height="210" viewBox="0 0 210 210">
          <circle
            cx="105"
            cy="105"
            r="85"
            fill="none"
            stroke="var(--soft-pink)"
            strokeWidth="16"
          />
          <circle
            cx="105"
            cy="105"
            r="85"
            fill="none"
            stroke="url(#pinkGradient)"
            strokeWidth="16"
            strokeDasharray="534"
            strokeDashoffset={534 - (534 * Math.min(currentCycleDay, 28)) / 28}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s ease-in-out', transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
          />
          <defs>
            <linearGradient id="pinkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff537b" />
              <stop offset="100%" stopColor="#ff8da1" />
            </linearGradient>
          </defs>
        </svg>

        {/* Ring Center Text */}
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>
            {lang === 'tr' ? 'Bugün' : 'Today'}
          </span>
          <h2 style={{ fontSize: '42px', fontWeight: '800', color: 'var(--accent-pink)', lineHeight: '1.0', margin: '4px 0' }}>
            {currentCycleDay}. Gün
          </h2>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: '500' }}>
            {lang === 'tr' ? 'Döngü Günü' : 'Cycle Day'}
          </span>
        </div>
      </div>

      <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '12px 0 20px 0', lineHeight: '1.5' }}>
        {phaseDescription}
      </p>

      {/* Countdown Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
        
        <div style={{
          background: 'var(--soft-pink)',
          borderRadius: '16px',
          padding: '14px',
          textAlign: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: 'var(--accent-pink)', marginBottom: '4px' }}>
            <Droplets size={16} />
            <span style={{ fontSize: '12px', fontWeight: '600' }}>
              {lang === 'tr' ? 'Sonraki Regl' : 'Next Period'}
            </span>
          </div>
          <h3 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)' }}>
            {daysUntilNextPeriod} Gün
          </h3>
        </div>

        <div style={{
          background: 'rgba(0, 184, 212, 0.1)',
          borderRadius: '16px',
          padding: '14px',
          textAlign: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', color: '#00838f', marginBottom: '4px' }}>
            <Sparkles size={16} />
            <span style={{ fontSize: '12px', fontWeight: '600' }}>
              {lang === 'tr' ? 'Yumurtlama' : 'Ovulation'}
            </span>
          </div>
          <h3 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)' }}>
            {daysUntilOvulation > 0 ? `${daysUntilOvulation} Gün` : 'Bugün 🥚'}
          </h3>
        </div>

      </div>

    </div>
  );
}
