import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

const getApiBase = () => {
  let url = import.meta.env.VITE_API_BASE_URL;
  if (url) {
    // Automatically append /api if missing in the environment variable
    if (!url.endsWith('/api') && !url.endsWith('/api/')) {
      url = url.endsWith('/') ? url + 'api' : url + '/api';
    }
    return url;
  }
  const origin = window.location.origin;
  if (origin.match(/:\d+$/)) {
    return origin.replace(/:\d+$/, ':5000') + '/api';
  }
  if (origin.includes('localhost') || origin.includes('127.0.0.1')) {
    return 'http://localhost:5000/api';
  }
  return 'http://localhost:5000/api';
};

const API_BASE = getApiBase();

export function AppProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);

  // Synchronize theme with DOM
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Sync auth state to LocalStorage
  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }, [token, user]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Auth Operations
  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      
      if (data.success) {
        setToken(data.token);
        setUser(data.user);
        setLoading(false);
        return { success: true };
      } else {
        setLoading(false);
        return { success: false, message: data.message };
      }
    } catch (error) {
      setLoading(false);
      return { success: false, message: 'Server is currently offline. Please try again.' };
    }
  };

  const register = async (regData) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(regData)
      });
      const data = await res.json();
      setLoading(false);
      return data;
    } catch (error) {
      setLoading(false);
      return { success: false, message: 'Server error during registration.' };
    }
  };

  const logout = () => {
    setToken('');
    setUser(null);
  };

  // Generic Authenticated Fetch utility
  const authFetch = async (endpoint, options = {}) => {
    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...options.headers
    };
    
    try {
      const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
      const data = await res.json();
      return data;
    } catch (err) {
      return { success: false, message: 'API Call Failed' };
    }
  };

  return (
    <AppContext.Provider value={{
      token,
      user,
      theme,
      notifications,
      loading,
      toggleTheme,
      login,
      register,
      logout,
      authFetch,
      setNotifications
    }}>
      {children}
    </AppContext.Provider>
  );
}
