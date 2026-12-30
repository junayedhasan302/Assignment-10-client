'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { authClient, clearAuthTokenCache, getAuthToken } from '@/lib/auth-client';
import { apiFetch } from '@/lib/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { data: sessionData, isPending: sessionPending } = authClient.useSession();
  const sessionUserId = sessionData?.user?.id || null;
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const loadedUserIdRef = useRef(null);

  const refreshUser = useCallback(async (force = false) => {
    if (!force && !sessionUserId) {
      loadedUserIdRef.current = null;
      setUser(null);
      setLoadingUser(false);
      return null;
    }

    // Only show blocking loading state when there is no loaded user yet or the user changed.
    // Background session refetches on browser tab focus must NOT unmount ProtectedRoute children.
    const isInitialOrDifferentUser =
      !loadedUserIdRef.current || (sessionUserId && loadedUserIdRef.current !== sessionUserId);
    if (isInitialOrDifferentUser) {
      setLoadingUser(true);
    }

    try {
      if (force) {
        await getAuthToken(true);
      }
      const res = await apiFetch('/api/users/profile');
      const liveUser = res.data?.user || null;
      loadedUserIdRef.current = liveUser?._id || liveUser?.id || sessionUserId || null;
      setUser(liveUser);
      return liveUser;
    } catch {
      if (isInitialOrDifferentUser || force) {
        loadedUserIdRef.current = null;
        setUser(null);
      }
      return null;
    } finally {
      setLoadingUser(false);
    }
  }, [sessionUserId]);

  useEffect(() => {
    if (!sessionPending) {
      Promise.resolve().then(() => refreshUser(false));
    }
  }, [sessionPending, sessionUserId, refreshUser]);

  const updateWishlist = useCallback((nextWishlist) => {
    if (!Array.isArray(nextWishlist)) return;
    setUser((prev) => (prev ? { ...prev, wishlist: nextWishlist } : prev));
  }, []);

  const logout = useCallback(async () => {
    try {
      await authClient.signOut();
    } finally {
      clearAuthTokenCache();
      loadedUserIdRef.current = null;
      setUser(null);
    }
  }, []);

  const value = {
    user,
    loading: (sessionPending && !user) || loadingUser,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === 'admin',
    isApprovedSeller: user?.role === 'seller' && user?.sellerStatus === 'approved',
    isPendingSeller: user?.role === 'seller' && user?.sellerStatus === 'pending',
    refreshUser,
    updateWishlist,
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
