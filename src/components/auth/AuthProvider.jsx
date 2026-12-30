'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { authClient, clearAuthTokenCache, getAuthToken } from '@/lib/auth-client';
import {
  broadcastAuthEvent,
  subscribeAuthEvents,
  subscribeLocalAuthExpired,
} from '@/lib/auth-sync';
import { apiFetch } from '@/lib/api';

const AuthContext = createContext(null);
const VISIBILITY_REFRESH_COOLDOWN_MS = 2000;

export function AuthProvider({ children }) {
  const { data: sessionData, isPending: sessionPending, refetch: refetchSession } = authClient.useSession();
  const sessionUserId = sessionData?.user?.id || null;

  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  const loadedUserIdRef = useRef(null);
  const authGenRef = useRef(0);
  const inFlightRefreshRef = useRef(null);
  const lastVisibilityCheckRef = useRef(0);

  const clearAuthState = useCallback(() => {
    authGenRef.current += 1;
    clearAuthTokenCache();
    loadedUserIdRef.current = null;
    inFlightRefreshRef.current = null;
    setUser(null);
    setLoadingUser(false);
  }, []);

  const refreshUser = useCallback(
    async (force = false, { skipTokenClear = false } = {}) => {
      if (!force && !sessionUserId) {
        clearAuthState();
        return null;
      }

      // Reuse an in-flight forced/normal refresh only when not switching epochs
      if (!force && inFlightRefreshRef.current) {
        return inFlightRefreshRef.current;
      }

      const isInitialOrDifferentUser =
        !loadedUserIdRef.current || (sessionUserId && loadedUserIdRef.current !== sessionUserId);

      // Hide stale UI immediately when switching accounts or performing a forced re-sync
      if (isInitialOrDifferentUser) {
        if (loadedUserIdRef.current && sessionUserId && loadedUserIdRef.current !== sessionUserId) {
          clearAuthTokenCache();
          setUser(null);
        }
        setLoadingUser(true);
      }

      const gen = (authGenRef.current += 1);

      const task = (async () => {
        try {
          if (force && !skipTokenClear) {
            clearAuthTokenCache();
            await getAuthToken(true);
          } else if (isInitialOrDifferentUser) {
            await getAuthToken(true);
          }

          // Bail if another auth transition happened while fetching the token
          if (gen !== authGenRef.current) return null;

          const res = await apiFetch('/api/users/profile');
          if (gen !== authGenRef.current) return null;

          const liveUser = res.data?.user || null;
          if (!liveUser) {
            clearAuthTokenCache();
            loadedUserIdRef.current = null;
            setUser(null);
            return null;
          }

          loadedUserIdRef.current = liveUser._id || liveUser?.id || sessionUserId || null;
          setUser(liveUser);
          return liveUser;
        } catch (err) {
          if (gen !== authGenRef.current) return null;

          const status = err?.status;
          const isAuthFailure = status === 401 || status === 403;

          // Always clear stale user/role state on 401/403 (expired, revoked, or banned)
          if (isAuthFailure || isInitialOrDifferentUser || force) {
            clearAuthTokenCache();
            loadedUserIdRef.current = null;
            setUser(null);
          }
          return null;
        } finally {
          if (gen === authGenRef.current) {
            setLoadingUser(false);
            inFlightRefreshRef.current = null;
          }
        }
      })();

      inFlightRefreshRef.current = task;
      return task;
    },
    [sessionUserId, clearAuthState]
  );

  // Sync whenever Better Auth's session hook settles or changes user ID
  useEffect(() => {
    if (!sessionPending) {
      Promise.resolve().then(() => refreshUser(false));
    }
  }, [sessionPending, sessionUserId, refreshUser]);

  // Listen for cross-tab auth lifecycle events (BroadcastChannel + storage fallback)
  useEffect(() => {
    const unsubscribe = subscribeAuthEvents(({ type }) => {
      if (type === 'logout' || type === 'expired') {
        clearAuthState();
        Promise.resolve(refetchSession?.()).catch(() => {});
        return;
      }

      // On 'login' or 'session-changed' in another tab:
      // drop stale cache and UI immediately, then re-verify live identity & role with the server.
      authGenRef.current += 1;
      clearAuthTokenCache();
      loadedUserIdRef.current = null;
      inFlightRefreshRef.current = null;
      setUser(null);
      setLoadingUser(true);

      Promise.resolve(refetchSession?.())
        .catch(() => {})
        .finally(() => {
          refreshUser(true, { skipTokenClear: true });
        });
    });

    return unsubscribe;
  }, [clearAuthState, refetchSession, refreshUser]);

  // Listen for local 401 Unauthorized responses on authenticated API calls
  useEffect(() => {
    const unsubscribe = subscribeLocalAuthExpired(() => {
      if (!loadedUserIdRef.current) return;
      clearAuthState();
      broadcastAuthEvent('expired');
      Promise.resolve(refetchSession?.()).catch(() => {});
    });
    return unsubscribe;
  }, [clearAuthState, refetchSession]);

  // Re-verify live session when a background tab becomes visible again (throttled)
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState !== 'visible') return;
      const now = Date.now();
      if (now - lastVisibilityCheckRef.current < VISIBILITY_REFRESH_COOLDOWN_MS) return;
      lastVisibilityCheckRef.current = now;

      if (!loadedUserIdRef.current && !sessionUserId) return;

      Promise.resolve(refetchSession?.())
        .catch(() => {})
        .finally(() => {
          refreshUser(true);
        });
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [sessionUserId, refetchSession, refreshUser]);

  const updateWishlist = useCallback((nextWishlist) => {
    if (!Array.isArray(nextWishlist)) return;
    setUser((prev) => (prev ? { ...prev, wishlist: nextWishlist } : prev));
  }, []);

  const logout = useCallback(async () => {
    clearAuthState();
    try {
      await authClient.signOut();
    } finally {
      clearAuthState();
      broadcastAuthEvent('logout');
      Promise.resolve(refetchSession?.()).catch(() => {});
    }
  }, [clearAuthState, refetchSession]);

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
