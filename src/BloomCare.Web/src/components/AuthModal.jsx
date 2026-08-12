import React, { useState } from 'react';
import { Heart, Sparkles, Lock, Mail, User, ShieldCheck } from 'lucide-react';
import { api } from '../services/api';

export default function AuthModal({ onLoginSuccess }) {
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      if (isLoginTab) {
        const res = await api.login(email, password);
        onLoginSuccess(res);
      } else {
        const res = await api.register(email, password, firstName, lastName);
        onLoginSuccess(res);
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemoUser = () => {
    setEmail('sevgili@bloomcare.com');
    setPassword('123456');
  };

  const handleQuickDemoAdmin = () => {
    setEmail('admin@bloomcare.com');
    setPassword('Admin123!');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div className="glass-card modal-animate" style={{ maxWidth: '440px', width: '100%', padding: '36px 28px' }}>
        
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #ff537b 0%, #ff8da1 100%)',
            margin: '0 auto 12px auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 20px rgba(255, 83, 123, 0.4)'
          }}>
            <Heart size={32} color="#ffffff" className="animate-heart" />
          </div>
          <h2 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--accent-pink)' }}>
            BloomCare
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
            Sevgilin için Özel Regl & Sağlık Portalı 🌸
          </p>
        </div>

        {/* Tab switcher */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '6px',
          background: 'var(--soft-pink)',
          padding: '4px',
          borderRadius: '50px',
          marginBottom: '24px'
        }}>
          <button 
            onClick={() => { setIsLoginTab(true); setErrorMsg(''); }}
            style={{
              border: 'none',
              padding: '10px 0',
              borderRadius: '50px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              background: isLoginTab ? 'var(--accent-pink)' : 'transparent',
              color: isLoginTab ? '#ffffff' : 'var(--text-muted)'
            }}
          >
            Giriş Yap
          </button>
          <button 
            onClick={() => { setIsLoginTab(false); setErrorMsg(''); }}
            style={{
              border: 'none',
              padding: '10px 0',
              borderRadius: '50px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              background: !isLoginTab ? 'var(--accent-pink)' : 'transparent',
              color: !isLoginTab ? '#ffffff' : 'var(--text-muted)'
            }}
          >
            Kayıt Ol
          </button>
        </div>

        {errorMsg && (
          <div style={{
            background: '#ffebee',
            color: '#c62828',
            padding: '10px',
            borderRadius: '12px',
            fontSize: '13px',
            marginBottom: '16px',
            textAlign: 'center'
          }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {!isLoginTab && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '14px' }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Ad</label>
                <input 
                  type="text" 
                  required
                  placeholder="Zeynep"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  style={{ width: '100%', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,83,123,0.3)', background: 'var(--bg-secondary)', color: 'var(--text-main)' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Soyad</label>
                <input 
                  type="text" 
                  required
                  placeholder="Yılmaz"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  style={{ width: '100%', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,83,123,0.3)', background: 'var(--bg-secondary)', color: 'var(--text-main)' }}
                />
              </div>
            </div>
          )}

          <div style={{ marginBottom: '14px' }}>
            <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>E-Posta Adresi</label>
            <input 
              type="email" 
              required
              placeholder="ornek@domain.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,83,123,0.3)', background: 'var(--bg-secondary)', color: 'var(--text-main)' }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Şifre</label>
            <input 
              type="password" 
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '12px', border: '1px solid rgba(255,83,123,0.3)', background: 'var(--bg-secondary)', color: 'var(--text-main)' }}
            />
          </div>

          <button type="submit" disabled={loading} className="btn-pink" style={{ width: '100%', justifyContent: 'center', fontSize: '16px' }}>
            {loading ? 'Yükleniyor...' : (isLoginTab ? 'Giriş Yap 💕' : 'Hesap Oluştur 🌸')}
          </button>
        </form>

        {/* Demo Fast Logins */}
        <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--soft-pink)', textAlign: 'center' }}>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginBottom: '10px' }}>
            Hızlı Test İçin Tek Tıkla Doldur:
          </span>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
            <button onClick={handleQuickDemoUser} className="btn-secondary" style={{ fontSize: '11px', padding: '6px 12px' }}>
              👤 Sevgili Hesabı Doldur
            </button>
            <button onClick={handleQuickDemoAdmin} className="btn-secondary" style={{ fontSize: '11px', padding: '6px 12px' }}>
              🛡️ Admin Hesabı Doldur
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
