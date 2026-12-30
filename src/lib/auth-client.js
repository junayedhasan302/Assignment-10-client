import { createAuthClient } from 'better-auth/react';
import { jwtClient } from 'better-auth/client/plugins';
import { APP_CONFIG } from './config';

const authBaseUrl =
  APP_CONFIG.authUrl ||
  (typeof window !== 'undefined' ? window.location.origin : undefined);

export const authClient = createAuthClient({
  ...(authBaseUrl ? { baseURL: authBaseUrl } : {}),
  fetchOptions: {
    credentials: 'include',
  },
  plugins: [jwtClient()],
});

let cachedJwt = null;
let cachedJwtAt = 0;
let tokenEpoch = 0;

/**
 * Retrieves a Better Auth JWT for authenticated Express API requests.
 * Caches briefly in memory (30s) to avoid redundant /api/auth/token calls,
 * while guarding against stale in-flight responses via tokenEpoch.
 */
export async function getAuthToken(forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && cachedJwt && now - cachedJwtAt < 30_000) {
    return cachedJwt;
  }

  const requestEpoch = tokenEpoch;

  try {
    const { data, error } = await authClient.token();
    // Discard if cache was invalidated while the token request was in flight
    if (requestEpoch !== tokenEpoch) {
      return null;
    }
    if (error || !data?.token) {
      cachedJwt = null;
      cachedJwtAt = 0;
      return null;
    }
    cachedJwt = data.token;
    cachedJwtAt = Date.now();
    return cachedJwt;
  } catch {
    if (requestEpoch === tokenEpoch) {
      cachedJwt = null;
      cachedJwtAt = 0;
    }
    return null;
  }
}

export function clearAuthTokenCache() {
  tokenEpoch += 1;
  cachedJwt = null;
  cachedJwtAt = 0;
}
