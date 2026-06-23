'use client';

import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import api from '../lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const verifyUser = useCallback(async () => {
    try {
      const { data } = await api.get('/api/auth/me');
      setUser(data.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    verifyUser();
  }, [verifyUser]);

  const login = async (email, password) => {
    const { data } = await api.post('/api/auth/login', { email, password });
    setUser(data.user);
    return data;
  };

  const register = async (name, email, photoURL, password) => {
    const { data } = await api.post('/api/auth/register', { name, email, photoURL, password });
    return data;
  };

  // Accepts either:
  //   googleLogin(credential)          — ID token from GoogleLogin component
  //   googleLogin(null, userFromAPI)   — Already authenticated, just sync state
  const googleLogin = async (credential, preloadedUser = null) => {
    if (preloadedUser) {
      setUser(preloadedUser);
      return { user: preloadedUser };
    }
    const { data } = await api.post('/api/auth/google', { credential });
    setUser(data.user);
    return data;
  };

  const logout = async () => {
    try {
      await api.post('/api/auth/logout');
    } catch {}
    setUser(null);
    router.push('/');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, googleLogin, logout, verifyUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
