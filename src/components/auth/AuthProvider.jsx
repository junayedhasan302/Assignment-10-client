'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { authClient, clearAuthTokenCache, getAuthToken } from '@/lib/auth-client';
import { apiFetch } from '@/lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { data: sessionData, isPending: sessionPending } = authClient.useSession();
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  const refreshUser = useCallback(async (force = false) => {
    if (!force && !sessionData?.user) {
      setUser(null);
      setLoadingUser(false);
      return null;
    }

    setLoadingUser(true);
    try {
      if (force) {
        await getAuthToken(true);
      }
      const res = await apiFetch('/api/users/profile');
      const liveUser = res.data?.user || null;
      setUser(liveUser);
      return liveUser;
    } catch {
      setUser(null);
      return null;
    } finally {
      setLoadingUser(false);
    }
  }, [sessionData]);

  useEffect(() => {
    if (!sessionPending) {
      Promise.resolve().then(() => refreshUser(false));
    }
  }, [sessionPending, refreshUser]);

  const logout = useCallback(async () => {
    try {
      await authClient.signOut();
    } finally {
      clearAuthTokenCache();
      setUser(null);
    }
  }, []);

  const value = {
    user,
    loading: sessionPending || loadingUser,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === 'admin',
    isApprovedSeller: user?.role === 'seller' && user?.sellerStatus === 'approved',
    isPendingSeller: user?.role === 'seller' && user?.sellerStatus === 'pending',
    refreshUser,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
