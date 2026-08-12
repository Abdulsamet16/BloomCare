import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import CycleRingCard from './components/CycleRingCard';
import InteractiveCalendar from './components/InteractiveCalendar';
import AiAdviceCard from './components/AiAdviceCard';
import PartnerCard from './components/PartnerCard';
import TrackersModal from './components/TrackersModal';
import AdminPanelModal from './components/AdminPanelModal';
import ProfileModal from './components/ProfileModal';
import SurpriseModal from './components/SurpriseModal';
import { api, getAuthToken, removeAuthToken } from './services/api';
import { Smile, Activity, GlassWater, Plus, Heart } from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('bloomcare_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [theme, setTheme] = useState('light');
  const [lang, setLang] = useState('tr');
  
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Modals state
  const [showLogModal, setShowLogModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [surpriseMessage, setSurpriseMessage] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (currentUser) {
      loadDashboard();
    }
  }, [currentUser]);

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const data = await api.getDashboard();
      setDashboardData(data);

      // Trigger surprise message modal immediately if available!
      if (data?.pendingSurpriseMessage) {
        setSurpriseMessage(data.pendingSurpriseMessage);
      }
    } catch (err) {
      console.error(err);
      if (err.message.includes('Giriş') || err.message.includes('Authorized') || err.message.includes('401')) {
        handleLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    removeAuthToken();
    setCurrentUser(null);
    setDashboardData(null);
  };

  const handleCloseSurprise = async () => {
    if (surpriseMessage) {
      try {
        await api.markSurpriseRead(surpriseMessage.id);
      } catch (e) {}
      setSurpriseMessage(null);
    }
  };

  if (!currentUser || !getAuthToken()) {
    return <AuthModal onLoginSuccess={(u) => setCurrentUser(u)} />;
  }

  const prediction = dashboardData?.prediction;

  return (
    <div style={{ minHeight: '100vh', paddingBottom: '60px' }}>
      
      {/* Top Navbar */}
      <Navbar
        user={currentUser}
        theme={theme}
        toggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        lang={lang}
        toggleLang={() => setLang(lang === 'tr' ? 'en' : 'tr')}
        onLogout={handleLogout}
        onOpenAdmin={() => setShowAdminModal(true)}
        onOpenProfile={() => setShowProfileModal(true)}
      />

      {/* Main Container */}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        
        {/* Welcome Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-main)' }}>
              {lang === 'tr' ? `Hoş Geldin, ${currentUser.firstName} ✨` : `Welcome back, ${currentUser.firstName} ✨`}
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              {lang === 'tr' ? 'Bugünün döngü ve sağlık istatistikleri hazır.' : 'Your cycle & health insights are ready for today.'}
            </p>
          </div>
          
          <button onClick={() => setShowLogModal(true)} className="btn-pink">
            <Plus size={18} /> {lang === 'tr' ? 'Günlük Veri Ekle' : 'Add Daily Entry'}
          </button>
        </div>

        {/* Dashboard Main Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          
          {/* Left Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* Cycle Gauge Card */}
            <CycleRingCard 
              prediction={prediction} 
              onOpenLogModal={() => setShowLogModal(true)} 
              lang={lang}
            />

            {/* AI Health Advice Card */}
            <AiAdviceCard prediction={prediction} />

            {/* Partner Connection Card */}
            <PartnerCard 
              user={currentUser} 
              partnerSummary={dashboardData?.partnerSummary} 
              onRefresh={loadDashboard} 
            />

          </div>

          {/* Right Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* Interactive Calendar */}
            <InteractiveCalendar prediction={prediction} lang={lang} />

            {/* Quick Status Cards Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              
              {/* Mood Status Card */}
              <div className="glass-card" style={{ padding: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <Smile size={18} color="var(--accent-pink)" />
                  <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>
                    Bugünkü Ruh Hali
                  </span>
                </div>
                <h4 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)' }}>
                  {dashboardData?.todayMood || 'Henüz eklenmedi 🌸'}
                </h4>
              </div>

              {/* Water Intake Card */}
              <div className="glass-card" style={{ padding: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <GlassWater size={18} color="#00bcd4" />
                  <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>
                    Su Tüketimi
                  </span>
                </div>
                <h4 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)' }}>
                  {dashboardData?.todayWaterIntakeMl || 0} / {dashboardData?.todayWaterTargetMl || 2500} ml
                </h4>
              </div>

            </div>

            {/* Symptoms Registered Today */}
            <div className="glass-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <Activity size={18} color="var(--accent-pink)" />
                <h4 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>
                  Bugün Kaydedilen Semptomlar
                </h4>
              </div>

              {dashboardData?.todaySymptoms && dashboardData.todaySymptoms.length > 0 ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {dashboardData.todaySymptoms.map((sym, i) => (
                    <span key={i} className="badge badge-period">
                      {sym}
                    </span>
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                  Bugün henüz semptom kaydı yapılmadı.
                </p>
              )}
            </div>

          </div>

        </div>

      </main>

      {/* Interactive Modals */}
      <TrackersModal
        isOpen={showLogModal}
        onClose={() => setShowLogModal(false)}
        onRefresh={loadDashboard}
        currentWaterIntake={dashboardData?.todayWaterIntakeMl || 0}
      />

      <AdminPanelModal
        isOpen={showAdminModal}
        onClose={() => setShowAdminModal(false)}
      />

      <ProfileModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        userProfile={currentUser}
        onProfileUpdated={loadDashboard}
      />

      <SurpriseModal
        surprise={surpriseMessage}
        onClose={handleCloseSurprise}
      />

    </div>
  );
}
