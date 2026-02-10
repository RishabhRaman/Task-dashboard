import React, { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { getProfileApi, loginApi, signupApi } from '../services/authService';
import type { AuthUser, ProfileUser } from '../types/auth';

type AuthState = {
  token: string | null;
  user: AuthUser | null;
  profile: ProfileUser | null;
  isAuthenticated: boolean;
  isBootstrapping: boolean;
  error: string | null;
  login: (input: { email: string; password: string }) => Promise<void>;
  signup: (input: { name: string; email: string; password: string }) => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const [user, setUser] = useState<AuthUser | null>(() => {
    const raw = localStorage.getItem('user');
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  });
  const [profile, setProfile] = useState<ProfileUser | null>(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isAuthenticated = !!token;

  const persist = useCallback((t: string, u: AuthUser) => {
    localStorage.setItem('token', t);
    localStorage.setItem('user', JSON.stringify(u));
    setToken(t);
    setUser(u);
  }, []);

  const clear = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setProfile(null);
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!localStorage.getItem('token')) return;
    const me = await getProfileApi();
    setProfile(me);
  }, []);

  const login = useCallback(
    async (input: { email: string; password: string }) => {
      setError(null);
      try {
        const { token: t, user: u } = await loginApi(input);
        persist(t, u);
        // Try to refresh profile, but don't fail login if it fails
        try {
          await refreshProfile();
        } catch (profileError) {
          // Profile refresh failed, but login was successful
          console.warn('Failed to refresh profile after login:', profileError);
        }
      } catch (error: any) {
        setError(error?.response?.data?.message || 'Login failed. Please try again.');
        throw error;
      }
    },
    [persist, refreshProfile]
  );

  const signup = useCallback(
    async (input: { name: string; email: string; password: string }) => {
      setError(null);
      try {
        const { token: t, user: u } = await signupApi(input);
        console.log('✅ Signup successful, token received');
        persist(t, u);
        // Small delay to ensure token is stored before making next request
        await new Promise(resolve => setTimeout(resolve, 100));
        // Try to refresh profile, but don't fail signup if it fails
        try {
          console.log('🔄 Attempting to refresh profile...');
          await refreshProfile();
          console.log('✅ Profile refreshed successfully');
        } catch (profileError: any) {
          // Profile refresh failed, but signup was successful
          console.warn('⚠️ Failed to refresh profile after signup:', {
            message: profileError?.response?.data?.message,
            status: profileError?.response?.status,
            token: localStorage.getItem('token')?.substring(0, 20),
          });
          // Don't throw - signup was successful, profile can be loaded later
        }
      } catch (error: any) {
        setError(error?.response?.data?.message || 'Signup failed. Please try again.');
        throw error;
      }
    },
    [persist, refreshProfile]
  );

  const logout = useCallback(() => {
    clear();
  }, [clear]);

  useEffect(() => {
    (async () => {
      try {
        if (token) await refreshProfile();
      } catch (e: any) {
        // If token is invalid/expired, force logout.
        clear();
        setError(e?.response?.data?.message || 'Session expired. Please log in again.');
      } finally {
        setIsBootstrapping(false);
      }
    })();
  }, [token, refreshProfile, clear]);

  const value = useMemo<AuthState>(
    () => ({
      token,
      user,
      profile,
      isAuthenticated,
      isBootstrapping,
      error,
      login,
      signup,
      logout,
      refreshProfile,
    }),
    [token, user, profile, isAuthenticated, isBootstrapping, error, login, signup, logout, refreshProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = React.useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}


