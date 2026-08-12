import React, { useState } from 'react';
import { X, User, Heart, Activity, ShieldAlert } from 'lucide-react';
import { api } from '../services/api';

export default function ProfileModal({ isOpen, onClose, userProfile, onProfileUpdated }) {
  const [firstName, setFirstName] = useState(userProfile?.firstName || '');
  const [lastName, setLastName] = useState(userProfile?.lastName || '');
  const [birthDate, setBirthDate] = useState(userProfile?.birthDate ? userProfile.birthDate.split('T')[0] : '');
  const [heightCm, setHeightCm] = useState(userProfile?.heightCm || 165);
  const [weightKg, setWeightKg] = useState(userProfile?.weightKg || 55);
  const [bloodType, setBloodType] = useState(userProfile?.bloodType || 'A Rh+');
  const [allergies, setAllergies] = useState(userProfile?.allergies || '');
  const [medications, setMedications] = useState(userProfile?.activeMedicationsSummary || '');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.updateProfile({
        firstName,
        lastName,
        birthDate: birthDate ? new Date(birthDate).toISOString() : null,
        heightCm: parseFloat(heightCm),
        weightKg: parseFloat(weightKg),
        bloodType,
        allergies,
        activeMedicationsSummary: medications
      });
      alert('Profil bilgileri güncellendi! ✨');
      if (onProfileUpdated) onProfileUpdated();
      onClose();
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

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
      <div className="glass-card modal-animate" style={{ maxWidth: '500px', width: '100%', position: 'relative' }}>
        
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
        >
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <User size={22} color="var(--accent-pink)" />
          <h3 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--accent-pink)' }}>
            Kullanıcı Sağlık Profili 🌸
          </h3>
        </div>

        <form onSubmit={handleSave}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Ad</label>
              <input 
                type="text" 
                value={firstName} 
                onChange={(e) => setFirstName(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,83,123,0.3)', background: 'var(--bg-secondary)', color: 'var(--text-main)' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Soyad</label>
              <input 
                type="text" 
                value={lastName} 
                onChange={(e) => setLastName(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,83,123,0.3)', background: 'var(--bg-secondary)', color: 'var(--text-main)' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginBottom: '14px' }}>
            <div>
              <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Boy (cm)</label>
              <input 
                type="number" 
                value={heightCm} 
                onChange={(e) => setHeightCm(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,83,123,0.3)', background: 'var(--bg-secondary)', color: 'var(--text-main)' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Kilo (kg)</label>
              <input 
                type="number" 
                value={weightKg} 
                onChange={(e) => setWeightKg(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,83,123,0.3)', background: 'var(--bg-secondary)', color: 'var(--text-main)' }}
              />
            </div>
            <div>
              <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Kan Grubu</label>
              <select
                value={bloodType}
                onChange={(e) => setBloodType(e.target.value)}
                style={{ width: '100%', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,83,123,0.3)', background: 'var(--bg-secondary)', color: 'var(--text-main)' }}
              >
                <option value="A Rh+">A Rh+</option>
                <option value="A Rh-">A Rh-</option>
                <option value="B Rh+">B Rh+</option>
                <option value="B Rh-">B Rh-</option>
                <option value="0 Rh+">0 Rh+</option>
                <option value="0 Rh-">0 Rh-</option>
                <option value="AB Rh+">AB Rh+</option>
                <option value="AB Rh-">AB Rh-</option>
              </select>
            </div>
          </div>

          <div style={{ marginBottom: '14px' }}>
            <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Doğum Tarihi</label>
            <input 
              type="date" 
              value={birthDate} 
              onChange={(e) => setBirthDate(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,83,123,0.3)', background: 'var(--bg-secondary)', color: 'var(--text-main)' }}
            />
          </div>

          <div style={{ marginBottom: '14px' }}>
            <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Alerjiler</label>
            <input 
              type="text" 
              placeholder="Örn: Penisilin, Toz..." 
              value={allergies} 
              onChange={(e) => setAllergies(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,83,123,0.3)', background: 'var(--bg-secondary)', color: 'var(--text-main)' }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Kullanılan İlaçlar</label>
            <input 
              type="text" 
              placeholder="Örn: Vitamin D3, Magnezyum..." 
              value={medications} 
              onChange={(e) => setMedications(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,83,123,0.3)', background: 'var(--bg-secondary)', color: 'var(--text-main)' }}
            />
          </div>

          <button type="submit" disabled={loading} className="btn-pink" style={{ width: '100%', justifyContent: 'center' }}>
            {loading ? 'Kaydediliyor...' : 'Profili Güncelle ✨'}
          </button>
        </form>

      </div>
    </div>
  );
}
