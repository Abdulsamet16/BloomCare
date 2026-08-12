import React, { useState } from 'react';
import { X, Droplets, Smile, Activity, Calendar as CalIcon, GlassWater, Check } from 'lucide-react';
import { api } from '../services/api';

export default function TrackersModal({ isOpen, onClose, onRefresh, currentWaterIntake = 0 }) {
  const [activeTab, setActiveTab] = useState('symptoms'); // symptoms, mood, cycle, water

  // Cycle State
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState('');
  const [flowIntensity, setFlowIntensity] = useState(3);
  const [painLevel, setPainLevel] = useState(2);

  // Mood State
  const [selectedMood, setSelectedMood] = useState(2); // Normal
  const [moodNote, setMoodNote] = useState('');

  // Symptoms State
  const allSymptoms = [
    "Kramp", "Baş ağrısı", "Bulantı", "İştah artışı", "Tatlı isteği", 
    "Bel ağrısı", "Karın ağrısı", "Gaz", "Şişkinlik", "Yorgunluk", 
    "Üşüme", "Terleme", "Kas ağrısı", "Baş dönmesi", "Uyku problemi"
  ];
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);

  // Water State
  const [waterMl, setWaterMl] = useState(currentWaterIntake);

  if (!isOpen) return null;

  const toggleSymptom = (sym) => {
    if (selectedSymptoms.includes(sym)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== sym));
    } else {
      setSelectedSymptoms([...selectedSymptoms, sym]);
    }
  };

  const handleSaveCycle = async () => {
    try {
      await api.logCycle({
        startDate: new Date(startDate).toISOString(),
        endDate: endDate ? new Date(endDate).toISOString() : null,
        flowIntensity: parseInt(flowIntensity),
        painLevel: parseInt(painLevel),
        bloodColor: "Kırmızı",
        hasClots: false,
        hasSpotting: false,
        painLocations: "Karın/Kasık"
      });
      onRefresh();
      onClose();
    } catch (e) {
      alert(e.message);
    }
  };

  const handleSaveSymptoms = async () => {
    try {
      await api.logSymptoms({
        logDate: new Date().toISOString(),
        symptoms: selectedSymptoms,
        painLevel: parseInt(painLevel)
      });
      onRefresh();
      onClose();
    } catch (e) {
      alert(e.message);
    }
  };

  const handleSaveMood = async () => {
    try {
      await api.logMood({
        logDate: new Date().toISOString(),
        mood: parseInt(selectedMood),
        intensity: 3,
        note: moodNote
      });
      onRefresh();
      onClose();
    } catch (e) {
      alert(e.message);
    }
  };

  const handleAddWater = async (amount) => {
    const newTotal = waterMl + amount;
    setWaterMl(newTotal);
    try {
      await api.logWater({
        logDate: new Date().toISOString(),
        intakeMl: newTotal,
        targetMl: 2500
      });
      onRefresh();
    } catch (e) {
      alert(e.message);
    }
  };

  const moodList = [
    { id: 1, label: 'Mutlu', emoji: '😀' },
    { id: 2, label: 'Normal', emoji: '🙂' },
    { id: 3, label: 'Üzgün', emoji: '😔' },
    { id: 4, label: 'Sinirli', emoji: '😡' },
    { id: 5, label: 'Hassas', emoji: '😭' },
    { id: 6, label: 'Yorgun', emoji: '😴' },
    { id: 7, label: 'Kaygılı', emoji: '😰' },
    { id: 8, label: 'Enerjik', emoji: '🤩' }
  ];

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0, 0, 0, 0.5)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9000,
      padding: '16px'
    }}>
      <div className="glass-card modal-animate" style={{ maxWidth: '540px', width: '100%', position: 'relative' }}>
        
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
        >
          <X size={20} />
        </button>

        <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '16px', color: 'var(--accent-pink)' }}>
          Günlük Güncelleme & Sağlık Kaydı 🌸
        </h3>

        {/* Tab Selection Bar */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', background: 'var(--soft-pink)', padding: '4px', borderRadius: '50px', marginBottom: '20px' }}>
          <button 
            onClick={() => setActiveTab('symptoms')}
            style={{
              border: 'none',
              padding: '8px 0',
              borderRadius: '50px',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              background: activeTab === 'symptoms' ? 'var(--accent-pink)' : 'transparent',
              color: activeTab === 'symptoms' ? '#fff' : 'var(--text-muted)'
            }}
          >
            Belirtiler
          </button>
          <button 
            onClick={() => setActiveTab('mood')}
            style={{
              border: 'none',
              padding: '8px 0',
              borderRadius: '50px',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              background: activeTab === 'mood' ? 'var(--accent-pink)' : 'transparent',
              color: activeTab === 'mood' ? '#fff' : 'var(--text-muted)'
            }}
          >
            Ruh Hali
          </button>
          <button 
            onClick={() => setActiveTab('water')}
            style={{
              border: 'none',
              padding: '8px 0',
              borderRadius: '50px',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              background: activeTab === 'water' ? 'var(--accent-pink)' : 'transparent',
              color: activeTab === 'water' ? '#fff' : 'var(--text-muted)'
            }}
          >
            Su Takibi
          </button>
          <button 
            onClick={() => setActiveTab('cycle')}
            style={{
              border: 'none',
              padding: '8px 0',
              borderRadius: '50px',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              background: activeTab === 'cycle' ? 'var(--accent-pink)' : 'transparent',
              color: activeTab === 'cycle' ? '#fff' : 'var(--text-muted)'
            }}
          >
            Regl Başlangıç
          </button>
        </div>

        {/* Tab 1: Symptoms */}
        {activeTab === 'symptoms' && (
          <div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>
              Bugün hissettiğin belirtileri seçebilirsin:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', maxHeight: '200px', overflowY: 'auto', paddingRight: '4px' }}>
              {allSymptoms.map((sym, idx) => {
                const isSelected = selectedSymptoms.includes(sym);
                return (
                  <span
                    key={idx}
                    onClick={() => toggleSymptom(sym)}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '50px',
                      fontSize: '13px',
                      fontWeight: '500',
                      cursor: 'pointer',
                      background: isSelected ? 'linear-gradient(135deg, #ff537b 0%, #ff8da1 100%)' : 'var(--soft-pink)',
                      color: isSelected ? '#ffffff' : 'var(--text-main)',
                      border: isSelected ? 'none' : '1px solid rgba(255, 83, 123, 0.15)',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {isSelected ? '✓ ' : ''}{sym}
                  </span>
                );
              })}
            </div>

            <div style={{ marginTop: '16px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>
                Ağrı Seviyesi: {painLevel} / 10
              </label>
              <input 
                type="range" 
                min="0" 
                max="10" 
                value={painLevel} 
                onChange={(e) => setPainLevel(e.target.value)} 
                style={{ width: '100%', accentColor: 'var(--accent-pink)', marginTop: '4px' }}
              />
            </div>

            <button onClick={handleSaveSymptoms} className="btn-pink" style={{ width: '100%', justifyContent: 'center', marginTop: '20px' }}>
              Belirtileri Kaydet ✨
            </button>
          </div>
        )}

        {/* Tab 2: Mood */}
        {activeTab === 'mood' && (
          <div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '12px' }}>
              Bugün kendini nasıl hissediyorsun?
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '16px' }}>
              {moodList.map(m => (
                <div
                  key={m.id}
                  onClick={() => setSelectedMood(m.id)}
                  style={{
                    padding: '12px 6px',
                    borderRadius: '16px',
                    textAlign: 'center',
                    cursor: 'pointer',
                    background: selectedMood === m.id ? 'var(--soft-pink)' : 'transparent',
                    border: selectedMood === m.id ? '2px solid var(--accent-pink)' : '1px solid rgba(0, 0, 0, 0.05)',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ fontSize: '28px', marginBottom: '4px' }}>{m.emoji}</div>
                  <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-main)' }}>{m.label}</span>
                </div>
              ))}
            </div>

            <input 
              type="text" 
              placeholder="Bugün hakkında bir not ekle (isteğe bağlı)..."
              value={moodNote}
              onChange={(e) => setMoodNote(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 83, 123, 0.2)',
                background: 'rgba(255, 255, 255, 0.5)',
                color: 'var(--text-main)',
                fontSize: '14px'
              }}
            />

            <button onClick={handleSaveMood} className="btn-pink" style={{ width: '100%', justifyContent: 'center', marginTop: '20px' }}>
              Ruh Halini Kaydet 💖
            </button>
          </div>
        )}

        {/* Tab 3: Water */}
        {activeTab === 'water' && (
          <div style={{ textAlign: 'center' }}>
            <GlassWater size={48} color="#00bcd4" style={{ margin: '0 auto 8px auto' }} />
            <h4 style={{ fontSize: '28px', fontWeight: '800', color: '#00838f' }}>
              {waterMl} ml / 2500 ml
            </h4>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '20px' }}>
              Günlük hidrasyon hedefine ulaşmak için bir bardak ekle:
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginBottom: '20px' }}>
              <button onClick={() => handleAddWater(250)} className="btn-secondary" style={{ padding: '12px 20px', fontSize: '14px' }}>
                +250 ml (1 Bardak) 🥛
              </button>
              <button onClick={() => handleAddWater(500)} className="btn-secondary" style={{ padding: '12px 20px', fontSize: '14px' }}>
                +500 ml (Şişe) 💧
              </button>
            </div>

            <button onClick={onClose} className="btn-pink" style={{ width: '100%', justifyContent: 'center' }}>
              Tamamlandı
            </button>
          </div>
        )}

        {/* Tab 4: Cycle Log */}
        {activeTab === 'cycle' && (
          <div>
            <div style={{ marginBottom: '14px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                Adet Başlangıç Tarihi:
              </label>
              <input 
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,83,123,0.3)', background: 'var(--bg-secondary)', color: 'var(--text-main)' }}
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                Adet Bitiş Tarihi (Opsiyonel):
              </label>
              <input 
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,83,123,0.3)', background: 'var(--bg-secondary)', color: 'var(--text-main)' }}
              />
            </div>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                Kanama Yoğunluğu:
              </label>
              <select
                value={flowIntensity}
                onChange={(e) => setFlowIntensity(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,83,123,0.3)', background: 'var(--bg-secondary)', color: 'var(--text-main)' }}
              >
                <option value={1}>Lekelenme</option>
                <option value={2}>Hafif</option>
                <option value={3}>Orta</option>
                <option value={4}>Yoğun</option>
              </select>
            </div>

            <button onClick={handleSaveCycle} className="btn-pink" style={{ width: '100%', justifyContent: 'center' }}>
              Adet Tarihini Kaydet 🩸
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
