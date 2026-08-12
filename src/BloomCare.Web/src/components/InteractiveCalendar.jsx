import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalIcon } from 'lucide-react';

export default function InteractiveCalendar({ prediction, lang }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  if (!prediction) return null;

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthNamesTr = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  const monthNamesEn = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  const dayLabelsTr = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
  const dayLabelsEn = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  // Date highlights calculation
  const isPeriodDay = (day) => {
    if (!prediction.NextPeriodStartDate) return false;
    const pDate = new Date(prediction.NextPeriodStartDate);
    const target = new Date(year, month, day);
    const endP = new Date(pDate);
    endP.setDate(endP.getDate() + (prediction.AveragePeriodDuration || 5));
    return target >= pDate && target < endP;
  };

  const isOvulationDay = (day) => {
    if (!prediction.NextOvulationDate) return false;
    const oDate = new Date(prediction.NextOvulationDate);
    return oDate.getFullYear() === year && oDate.getMonth() === month && oDate.getDate() === day;
  };

  const isFertileDay = (day) => {
    if (!prediction.FertileWindowStartDate || !prediction.FertileWindowEndDate) return false;
    const target = new Date(year, month, day);
    const fStart = new Date(prediction.FertileWindowStartDate);
    const fEnd = new Date(prediction.FertileWindowEndDate);
    return target >= fStart && target <= fEnd;
  };

  const isPmsDay = (day) => {
    if (!prediction.PmsStartDate || !prediction.PmsEndDate) return false;
    const target = new Date(year, month, day);
    const pmsStart = new Date(prediction.PmsStartDate);
    const pmsEnd = new Date(prediction.PmsEndDate);
    return target >= pmsStart && target <= pmsEnd;
  };

  const isToday = (day) => {
    const today = new Date();
    return today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;
  };

  const renderCells = () => {
    const cells = [];
    // Empty cells before first day
    for (let i = 0; i < firstDay; i++) {
      cells.push(<div key={`empty-${i}`} style={{ height: '42px' }}></div>);
    }
    // Days
    for (let d = 1; d <= daysInMonth; d++) {
      const todayMark = isToday(d);
      const period = isPeriodDay(d);
      const ovulation = isOvulationDay(d);
      const fertile = isFertileDay(d);
      const pms = isPmsDay(d);

      let bg = 'transparent';
      let color = 'var(--text-main)';
      let border = 'none';

      if (period) {
        bg = 'linear-gradient(135deg, #ff537b 0%, #ff8da1 100%)';
        color = '#ffffff';
      } else if (ovulation) {
        bg = '#00bcd4';
        color = '#ffffff';
      } else if (fertile) {
        bg = 'rgba(186, 104, 200, 0.25)';
        color = '#ab47bc';
      } else if (pms) {
        bg = 'rgba(255, 179, 0, 0.2)';
        color = '#f57f17';
      }

      if (todayMark) {
        border = '2px solid var(--accent-pink)';
      }

      cells.push(
        <div 
          key={`day-${d}`}
          style={{
            height: '42px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            fontWeight: todayMark || period || ovulation ? '700' : '500',
            background: bg,
            color: color,
            border: border,
            cursor: 'pointer',
            transition: 'transform 0.2s ease',
            margin: '2px'
          }}
          title={
            period ? 'Tahmini Regl Günü 🩸' :
            ovulation ? 'Yumurtlama (Ovülasyon) Günü 🥚' :
            fertile ? 'Doğurganlık Penceresi 🌸' :
            pms ? 'PMS Evresi ☁️' : `${d} ${monthNamesTr[month]}`
          }
        >
          {d}
        </div>
      );
    }
    return cells;
  };

  return (
    <div className="glass-card">
      
      {/* Calendar Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CalIcon size={20} color="var(--accent-pink)" />
          <h3 style={{ fontSize: '18px', fontWeight: '700' }}>
            {lang === 'tr' ? monthNamesTr[month] : monthNamesEn[month]} {year}
          </h3>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={prevMonth} className="btn-secondary" style={{ padding: '6px 12px' }}>
            <ChevronLeft size={16} />
          </button>
          <button onClick={nextMonth} className="btn-secondary" style={{ padding: '6px 12px' }}>
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Day Labels */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', textAlign: 'center', marginBottom: '10px' }}>
        {(lang === 'tr' ? dayLabelsTr : dayLabelsEn).map((lbl, idx) => (
          <span key={idx} style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>
            {lbl}
          </span>
        ))}
      </div>

      {/* Grid Days */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
        {renderCells()}
      </div>

      {/* Legend Footer */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '12px',
        justifyContent: 'center',
        marginTop: '20px',
        paddingTop: '16px',
        borderTop: '1px solid var(--soft-pink)',
        fontSize: '12px'
      }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff537b' }}></span> Regl
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#00bcd4' }}></span> Ovülasyon
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ba68c8' }}></span> Doğurganlık
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ffb300' }}></span> PMS
        </span>
      </div>

    </div>
  );
}
