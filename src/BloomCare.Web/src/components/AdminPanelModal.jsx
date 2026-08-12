import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, Send, Users, Mail, Sparkles, Heart } from 'lucide-react';
import { api } from '../services/api';

export default function AdminPanelModal({ isOpen, onClose }) {
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState('');
  const [senderTitle, setSenderTitle] = useState('Seni Çok Seven Partnerinden ❤️');
  const [messageText, setMessageText] = useState('Bugün seni çok seviyorum ❤️ Gününe neşe ve gülücük katması dileğiyle 🌸');
  const [iconEmoji, setIconEmoji] = useState('💖');
  const [loading, setLoading] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      loadUsers();
    }
  }, [isOpen]);

  const loadUsers = async () => {
    try {
      const list = await api.getAdminUsers();
      setUsers(list || []);
      if (list && list.length > 0) {
        setSelectedUserId(list[0].id);
      }
    } catch (e) {
      console.error(e);
    }
  };

  if (!isOpen) return null;

  const handleSendSurprise = async () => {
    if (!selectedUserId || !messageText.trim()) return;
    setLoading(true);
    setSentSuccess(false);
    try {
      await api.sendSurpriseMessageAdmin(selectedUserId, senderTitle, messageText, iconEmoji);
      setSentSuccess(true);
      setTimeout(() => setSentSuccess(false), 4000);
    } catch (e) {
      alert(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0, 0, 0, 0.6)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      padding: '20px'
    }}>
      <div className="glass-card modal-animate" style={{ maxWidth: '600px', width: '100%', position: 'relative' }}>
        
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
        >
          <X size={20} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
          <ShieldCheck size={24} color="var(--accent-pink)" />
          <h3 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--accent-pink)' }}>
            Admin Kontrol Paneli & Sürpriz Mesaj Gönderici 💖
          </h3>
        </div>

        {/* Section 1: Target User Surprise Message */}
        <div style={{
          background: 'var(--soft-pink)',
          borderRadius: '20px',
          padding: '20px',
          border: '1px solid rgba(255, 83, 123, 0.25)',
          marginBottom: '20px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
            <Sparkles size={18} color="#ff537b" />
            <h4 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>
              Kullanıcıya Özel Sürpriz Mesaj Tanımla
            </h4>
          </div>

          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '14px' }}>
            Buradan seçeceğiniz kullanıcı siteye hesabıyla giriş yaptığında ana ekranda harika bir animasyonlu popup ile sürpriz mesajınız gösterilecektir.
          </p>

          {/* Select User */}
          <div style={{ marginBottom: '12px' }}>
            <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
              1. Mesaj Gönderilecek Hesabı Seç:
            </label>
            <select
              value={selectedUserId}
              onChange={(e) => setSelectedUserId(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 83, 123, 0.3)',
                background: 'var(--bg-secondary)',
                color: 'var(--text-main)',
                fontSize: '14px',
                fontWeight: '600'
              }}
            >
              {users.map(u => (
                <option key={u.id} value={u.id}>
                  {u.firstName} {u.lastName} ({u.email}) - Kodu: {u.partnerCode}
                </option>
              ))}
            </select>
          </div>

          {/* Header Title */}
          <div style={{ marginBottom: '12px' }}>
            <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
              2. Mesaj Başlığı:
            </label>
            <input 
              type="text"
              value={senderTitle}
              onChange={(e) => setSenderTitle(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 83, 123, 0.3)',
                background: 'var(--bg-secondary)',
                color: 'var(--text-main)',
                fontSize: '14px'
              }}
            />
          </div>

          {/* Message Text */}
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
              3. Sürpriz Mesaj İçeriği:
            </label>
            <textarea 
              rows={3}
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: '12px',
                border: '1px solid rgba(255, 83, 123, 0.3)',
                background: 'var(--bg-secondary)',
                color: 'var(--text-main)',
                fontSize: '14px'
              }}
            />
          </div>

          {sentSuccess && (
            <div style={{
              background: '#e8f5e9',
              color: '#2e7d32',
              padding: '10px',
              borderRadius: '12px',
              fontSize: '13px',
              fontWeight: '600',
              textAlign: 'center',
              marginBottom: '14px'
            }}>
              ✓ Sürpriz mesaj başarıyla kaydedildi! Kullanıcı girişinde gösterilecek 🎉
            </div>
          )}

          <button 
            onClick={handleSendSurprise} 
            disabled={loading}
            className="btn-pink" 
            style={{ width: '100%', justifyContent: 'center' }}
          >
            <Send size={16} /> {loading ? 'Gönderiliyor...' : 'Sürpriz Mesajı Hesaba Tanımla ❤️'}
          </button>
        </div>

      </div>
    </div>
  );
}
