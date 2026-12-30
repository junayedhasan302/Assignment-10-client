'use client';

import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { authClient, clearAuthTokenCache } from '@/lib/auth-client';
import { broadcastAuthEvent } from '@/lib/auth-sync';
import { apiFetch } from '@/lib/api';
import { useToast } from '@/components/ui/ToastProvider';

export default function GoogleAuthButton({ label = 'Continue with Google' }) {
  const { showToast } = useToast();
  const [googleEnabled, setGoogleEnabled] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    apiFetch('/api/auth/providers', { auth: false })
      .then((res) => {
        if (typeof res.data?.google === 'boolean') {
          setGoogleEnabled(res.data.google);
        }
      })
      .catch(() => {});
  }, []);

  const handleGoogleSignIn = async () => {
    if (!googleEnabled) {
      showToast(
        'Google OAuth is not configured yet. Add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in server/.env.',
        'info'
      );
      return;
    }

    setLoading(true);
    try {
      clearAuthTokenCache();
      broadcastAuthEvent('session-changed');
      const callbackURL = `${window.location.origin}/dashboard/user`;
      const { error } = await authClient.signIn.social({
        provider: 'google',
        callbackURL,
      });
      if (error) {
        showToast(error.message || 'Google sign-in failed or was cancelled.', 'error');
      }
    } catch (err) {
      showToast(err.message || 'Unable to connect to Google sign-in.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      disabled={loading}
      onClick={handleGoogleSignIn}
      className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 hover:bg-stone-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 disabled:opacity-50 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:hover:bg-stone-700 transition-colors"
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#EA4335"
            d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z"
          />
          <path
            fill="#34A853"
            d="M3.7 7.6l3.2 2.3C7.7 7.8 9.7 6.5 12 6.5c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 8.3 2.5 5.1 4.6 3.7 7.6z"
          />
          <path
            fill="#FBBC05"
            d="M12 21.5c2.5 0 4.6-.8 6.1-2.3l-2.9-2.4c-.8.5-1.8.9-3.2.9-2.5 0-4.6-1.7-5.3-4l-3.2 2.5c1.4 3 4.6 5.3 8.5 5.3z"
          />
          <path
            fill="#4285F4"
            d="M21.1 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.5c-.3 1.3-1 2.4-2.3 3.2l2.9 2.4c1.7-1.6 3-4 3-7.9z"
          />
        </svg>
      )}
      {loading ? 'Connecting to Google...' : label}
    </button>
  );
}
