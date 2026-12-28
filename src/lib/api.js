import { APP_CONFIG } from './config';
import { getAuthToken } from './auth-client';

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
 * when `auth` is true (default) or optional, and normalizes error responses.
 */
export async function apiFetch(path, { method = 'GET', body = null, auth = true, headers = {} } = {}) {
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

  const res = await fetch(`${APP_CONFIG.apiUrl}${path}`, {
    method,
    headers: finalHeaders,
    credentials: 'include',
    body: body !== null ? (body instanceof FormData ? body : JSON.stringify(body)) : undefined,
  });

  const payload = await res.json().catch(() => ({
    success: false,
    message: `Request failed with status ${res.status}`,
  }));

  if (!res.ok || payload.success === false) {
    throw new ApiError(payload.message || 'Something went wrong', res.status, payload);
  }

  return payload;
}
