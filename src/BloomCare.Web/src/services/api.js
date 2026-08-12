const API_BASE_URL = 'http://localhost:5014/api';

export const getAuthToken = () => localStorage.getItem('bloomcare_token');
export const setAuthToken = (token) => localStorage.setItem('bloomcare_token', token);
export const removeAuthToken = () => {
  localStorage.removeItem('bloomcare_token');
  localStorage.removeItem('bloomcare_user');
};

const authHeaders = () => {
  const token = getAuthToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

export const api = {
  // Auth
  login: async (email, password) => {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Giriş yapılamadı.');
    setAuthToken(data.token);
    localStorage.setItem('bloomcare_user', JSON.stringify(data));
    return data;
  },

  register: async (email, password, firstName, lastName) => {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, firstName, lastName })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Kayıt olunamadı.');
    setAuthToken(data.token);
    localStorage.setItem('bloomcare_user', JSON.stringify(data));
    return data;
  },

  getProfile: async () => {
    const res = await fetch(`${API_BASE_URL}/auth/profile`, { headers: authHeaders() });
    if (!res.ok) throw new Error('Profil yüklenemedi');
    return res.json();
  },

  updateProfile: async (profileData) => {
    const res = await fetch(`${API_BASE_URL}/auth/profile`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(profileData)
    });
    return res.json();
  },

  // Dashboard
  getDashboard: async () => {
    const res = await fetch(`${API_BASE_URL}/dashboard`, { headers: authHeaders() });
    if (!res.ok) throw new Error('Dashboard yüklenemedi');
    return res.json();
  },

  // Trackers
  logCycle: async (cycleData) => {
    const res = await fetch(`${API_BASE_URL}/tracking/cycles`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(cycleData)
    });
    return res.json();
  },

  getCycleHistory: async () => {
    const res = await fetch(`${API_BASE_URL}/tracking/cycles/history`, { headers: authHeaders() });
    return res.json();
  },

  logSymptoms: async (symptomData) => {
    const res = await fetch(`${API_BASE_URL}/tracking/symptoms`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(symptomData)
    });
    return res.json();
  },

  logMood: async (moodData) => {
    const res = await fetch(`${API_BASE_URL}/tracking/moods`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(moodData)
    });
    return res.json();
  },

  logWater: async (waterData) => {
    const res = await fetch(`${API_BASE_URL}/tracking/water`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(waterData)
    });
    return res.json();
  },

  // Partner
  pairPartner: async (partnerCode) => {
    const res = await fetch(`${API_BASE_URL}/partner/pair`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ partnerCode })
    });
    return res.json();
  },

  // Surprise Messages
  markSurpriseRead: async (messageId) => {
    const res = await fetch(`${API_BASE_URL}/surprise/read/${messageId}`, {
      method: 'POST',
      headers: authHeaders()
    });
    return res.json();
  },

  // Admin
  getAdminUsers: async () => {
    const res = await fetch(`${API_BASE_URL}/admin/users`, { headers: authHeaders() });
    return res.json();
  },

  sendSurpriseMessageAdmin: async (targetUserId, senderTitle, messageText, iconEmoji) => {
    const res = await fetch(`${API_BASE_URL}/admin/surprise-message`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ targetUserId, senderTitle, messageText, iconEmoji })
    });
    return res.json();
  }
};
