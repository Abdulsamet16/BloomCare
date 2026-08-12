import React from 'react';
import { Heart, Sun, Moon, LogOut, ShieldCheck, User } from 'lucide-react';

export default function Navbar({ user, theme, toggleTheme, lang, toggleLang, onLogout, onOpenAdmin, onOpenProfile }) {
  return (
    <header className="glass-card" style={{ borderRadius: '0 0 24px 24px', padding: '16px 32px', marginBottom: '28px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #ff537b 0%, #ff8da1 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(255, 83, 123, 0.4)'
          }}>
            <Heart size={24} color="#ffffff" className="animate-heart" />
          </div>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--accent-pink)', lineHeight: '1.1' }}>
              BloomCare
            </h1>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '500' }}>
              {lang === 'tr' ? 'Kadın Sağlığı & Regl Portalı' : 'Women\'s Health & Period Tracker'}
            </span>
          </div>
        </div>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          
          {/* Language Toggle */}
          <button 
            onClick={toggleLang} 
            className="btn-secondary"
            style={{ padding: '6px 14px', fontSize: '12px' }}
          >
            🌐 {lang.toUpperCase()}
          </button>

          {/* Theme Switcher */}
          <button 
            onClick={toggleTheme} 
            className="btn-secondary"
            style={{ padding: '8px', borderRadius: '50%' }}
            title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Admin Panel Badge if Admin */}
          {user?.isAdmin && (
            <button onClick={onOpenAdmin} className="btn-secondary" style={{ background: '#fff0f5', color: '#ff537b', borderColor: '#ff537b' }}>
              <ShieldCheck size={16} /> Admin Panel
            </button>
          )}

          {/* Profile & Logout */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginLeft: '8px' }}>
            <button 
              onClick={onOpenProfile}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'var(--soft-pink)',
                padding: '6px 14px',
                borderRadius: '50px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              <User size={16} color="var(--accent-pink)" />
              <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>
                {user?.firstName || 'Profil'}
              </span>
            </button>

            <button 
              onClick={onLogout} 
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
              title="Çıkış Yap"
            >
              <LogOut size={18} />
            </button>
          </div>

        </div>

      </div>
    </header>
  );
}
