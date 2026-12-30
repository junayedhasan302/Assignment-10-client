/**
 * Cross-tab authentication lifecycle signaling helper.
 *
 * Security invariants:
 * - Never broadcasts tokens, cookies, passwords, emails, roles, or user objects.
 * - Only emits minimal lifecycle event types so other tabs invalidate stale caches
 *   and re-verify the live session directly with the backend server.
 * - Uses BroadcastChannel with a localStorage `storage` event fallback, deduplicated
 *   by event ID to prevent duplicate refreshes and ping-pong loops.
 */

const CHANNEL_NAME = 'kenabecha-auth-sync';
const STORAGE_KEY = 'kenabecha-auth-event';
const MAX_SEEN_IDS = 32;

const seenIds = new Set();
const localExpiredListeners = new Set();
let sharedChannel = null;

function rememberId(id) {
  if (!id) return false;
  if (seenIds.has(id)) return false;
  seenIds.add(id);
  if (seenIds.size > MAX_SEEN_IDS) {
    const oldest = seenIds.values().next().value;
    seenIds.delete(oldest);
  }
  return true;
}

function getChannel() {
  if (typeof window === 'undefined' || typeof BroadcastChannel === 'undefined') {
    return null;
  }
  if (!sharedChannel) {
    try {
      sharedChannel = new BroadcastChannel(CHANNEL_NAME);
    } catch {
      return null;
    }
  }
  return sharedChannel;
}

function isValidEventType(type) {
  return type === 'login' || type === 'logout' || type === 'session-changed' || type === 'expired';
}

/**
 * Emits a secret-free auth lifecycle event to all other tabs on the same origin.
 */
export function broadcastAuthEvent(type) {
  if (typeof window === 'undefined' || !isValidEventType(type)) return;

  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  rememberId(id);

  const eventPayload = {
    id,
    type,
    ts: Date.now(),
  };

  try {
    const channel = getChannel();
    if (channel) {
      channel.postMessage(eventPayload);
    }
  } catch {
    // Ignore BroadcastChannel errors (e.g. closed channel)
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(eventPayload));
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

/**
 * Subscribes to auth lifecycle events coming from OTHER tabs on the same origin.
 * Returns an unsubscribe function.
 */
export function subscribeAuthEvents(handler) {
  if (typeof window === 'undefined' || typeof handler !== 'function') {
    return () => {};
  }

  const dispatchIfNew = (raw) => {
    if (!raw || typeof raw !== 'object') return;
    const { id, type, ts } = raw;
    if (!id || typeof id !== 'string' || !isValidEventType(type)) return;
    if (!rememberId(id)) return;
    handler({ id, type, ts: typeof ts === 'number' ? ts : Date.now() });
  };

  const channel = getChannel();
  const onMessage = (e) => dispatchIfNew(e?.data);
  if (channel) {
    channel.addEventListener('message', onMessage);
  }

  const onStorage = (e) => {
    if (e.key !== STORAGE_KEY || !e.newValue) return;
    try {
      const parsed = JSON.parse(e.newValue);
      dispatchIfNew(parsed);
    } catch {
      // Ignore malformed storage entries
    }
  };
  window.addEventListener('storage', onStorage);

  return () => {
    if (channel) {
      channel.removeEventListener('message', onMessage);
    }
    window.removeEventListener('storage', onStorage);
  };
}

/**
 * Local in-tab notification fired when an authenticated API request receives 401.
 * Avoids circular imports between api.js and AuthProvider.jsx.
 */
export function notifyLocalAuthExpired() {
  for (const listener of localExpiredListeners) {
    try {
      listener();
    } catch {
      // Ignore listener errors
    }
  }
}

export function subscribeLocalAuthExpired(listener) {
  if (typeof listener !== 'function') return () => {};
  localExpiredListeners.add(listener);
  return () => {
    localExpiredListeners.delete(listener);
  };
}
