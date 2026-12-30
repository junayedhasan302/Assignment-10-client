import { APP_CONFIG } from './config';
import { clearAuthTokenCache, getAuthToken } from './auth-client';
import { notifyLocalAuthExpired } from './auth-sync';

export class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

/**
 * Centralized API fetch helper that attaches Better Auth JWT Bearer tokens
 * when `auth` is true (default) or optional, enforces a request timeout,
 * and normalizes network and HTTP error responses into ApiError instances.
 */
export async function apiFetch(
  path,
  { method = 'GET', body = null, auth = true, headers = {}, timeoutMs = 20000, signal = null } = {}
) {
  const finalHeaders = {
    ...headers,
  };

  if (body !== null && !(body instanceof FormData)) {
    finalHeaders['Content-Type'] = 'application/json';
  }

  if (auth) {
    const token = await getAuthToken();
    if (token) {
      finalHeaders.Authorization = `Bearer ${token}`;
    }
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  let timedOut = false;

  const onExternalAbort = () => {
    controller?.abort(signal?.reason);
  };

  if (signal && controller) {
    if (signal.aborted) {
      const abortErr = new Error('Request cancelled');
      abortErr.name = 'AbortError';
      throw abortErr;
    }
    signal.addEventListener('abort', onExternalAbort, { once: true });
  }

  const timeoutId =
    controller && timeoutMs > 0
      ? setTimeout(() => {
          timedOut = true;
          controller.abort();
        }, timeoutMs)
      : null;

  let res;
  try {
    res = await fetch(`${APP_CONFIG.apiUrl}${path}`, {
      method,
      headers: finalHeaders,
      credentials: 'include',
      signal: controller?.signal,
      body: body !== null ? (body instanceof FormData ? body : JSON.stringify(body)) : undefined,
    });
  } catch (err) {
    if (err?.name === 'AbortError' || signal?.aborted) {
      if (timedOut && !signal?.aborted) {
        throw new ApiError(
          'The request timed out. Please check your connection and try again.',
          408
        );
      }
      const abortErr = new Error('Request cancelled');
      abortErr.name = 'AbortError';
      throw abortErr;
    }
    throw new ApiError(
      'Unable to reach the server. Please check your internet connection and try again.',
      0
    );
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
    if (signal && controller) {
      signal.removeEventListener('abort', onExternalAbort);
    }
  }

  const payload = await res.json().catch(() => ({
    success: false,
    message: `Request failed with status ${res.status}`,
  }));

  if (!res.ok || payload.success === false) {
    if (auth && res.status === 401) {
      clearAuthTokenCache();
      notifyLocalAuthExpired();
    }
    throw new ApiError(payload.message || 'Something went wrong', res.status, payload);
  }

  return payload;
}
