import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from './api';
import { sessionEndsAt, sessionExpired } from './session';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('tk_token') || '');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('tk_token')));

  useEffect(() => {
    const syncToken = () => {
      const next = localStorage.getItem('tk_token') || '';
      if (next && sessionExpired(next)) {
        localStorage.removeItem('tk_token');
        setToken('');
        setUser(null);
        return;
      }
      setToken((current) => (current === next ? current : next));
    };
    window.addEventListener('storage', syncToken);
    window.addEventListener('focus', syncToken);
    document.addEventListener('visibilitychange', syncToken);
    return () => {
      window.removeEventListener('storage', syncToken);
      window.removeEventListener('focus', syncToken);
      document.removeEventListener('visibilitychange', syncToken);
    };
  }, []);

  useEffect(() => {
    if (!token) {
      setUser(null);
      setLoading(false);
      return undefined;
    }
    if (sessionExpired(token)) {
      localStorage.removeItem('tk_token');
      setToken('');
      setUser(null);
      setLoading(false);
      return undefined;
    }
    const remaining = sessionEndsAt(token) - Date.now();
    const timer = setTimeout(() => {
      localStorage.removeItem('tk_token');
      setToken('');
      setUser(null);
    }, remaining);
    let active = true;
    api.me(token)
      .then((data) => {
        if (active) setUser(data.user);
      })
      .catch(() => {
        localStorage.removeItem('tk_token');
        if (active) {
          setToken('');
          setUser(null);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [token]);

  const value = useMemo(() => ({
    token,
    user,
    loading,
    isAuthenticated: Boolean(token && user),
    async login(emailOrPhone, password) {
      const data = await api.login({ emailOrPhone, password });
      localStorage.setItem('tk_token', data.token);
      setUser(data.user);
      setToken(data.token);
      return data.user;
    },
    async register(payload) {
      const data = await api.register(payload);
      localStorage.setItem('tk_token', data.token);
      setUser(data.user);
      setToken(data.token);
      return data.user;
    },
    logout() {
      localStorage.removeItem('tk_token');
      setToken('');
      setUser(null);
    }
  }), [token, user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
