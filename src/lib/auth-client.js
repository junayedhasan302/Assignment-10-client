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

/**
 * Retrieves a Better Auth JWT for authenticated Express API requests.
 * Caches briefly in memory to avoid redundant /api/auth/token calls.
 */
export async function getAuthToken(forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && cachedJwt && now - cachedJwtAt < 60_000) {
    return cachedJwt;
  }

  try {
    const { data, error } = await authClient.token();
    if (error || !data?.token) {
      cachedJwt = null;
      return null;
    }
    cachedJwt = data.token;
    cachedJwtAt = now;
    return cachedJwt;
  } catch {
    cachedJwt = null;
    return null;
  }
}

export function clearAuthTokenCache() {
  cachedJwt = null;
  cachedJwtAt = 0;
}
