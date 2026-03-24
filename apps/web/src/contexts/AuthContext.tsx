'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, type AuthUser } from '@/lib/api';

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  loading: boolean;
}

interface AuthContextValue extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY_REFRESH = 'owlspire_refresh_token';
const STORAGE_KEY_ACCESS = 'owlspire_access_token';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    accessToken: null,
    loading: true,
  });

  // Restore session on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY_REFRESH);
    if (!stored) {
      setState((s) => ({ ...s, loading: false }));
      return;
    }

    api
      .refresh(stored)
      .then(({ accessToken }) => {
        localStorage.setItem(STORAGE_KEY_ACCESS, accessToken);
        return api.me(accessToken).then(({ user }) => {
          setState({ user, accessToken, loading: false });
        });
      })
      .catch(() => {
        localStorage.removeItem(STORAGE_KEY_REFRESH);
        localStorage.removeItem(STORAGE_KEY_ACCESS);
        setState({ user: null, accessToken: null, loading: false });
      });
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const { user, accessToken, refreshToken } = await api.login(email, password);
    localStorage.setItem(STORAGE_KEY_REFRESH, refreshToken);
    localStorage.setItem(STORAGE_KEY_ACCESS, accessToken);
    setState({ user, accessToken, loading: false });
  }, []);

  const signup = useCallback(async (email: string, password: string, name?: string) => {
    const { user, accessToken, refreshToken } = await api.signup(email, password, name);
    localStorage.setItem(STORAGE_KEY_REFRESH, refreshToken);
    localStorage.setItem(STORAGE_KEY_ACCESS, accessToken);
    setState({ user, accessToken, loading: false });
  }, []);

  const logout = useCallback(async () => {
    const refresh = localStorage.getItem(STORAGE_KEY_REFRESH);
    if (refresh) {
      await api.logout(refresh).catch(() => {});
    }
    localStorage.removeItem(STORAGE_KEY_REFRESH);
    localStorage.removeItem(STORAGE_KEY_ACCESS);
    setState({ user: null, accessToken: null, loading: false });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
