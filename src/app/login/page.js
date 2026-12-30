'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { authClient, clearAuthTokenCache } from '@/lib/auth-client';
import { broadcastAuthEvent } from '@/lib/auth-sync';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';
import BrandLogo from '@/components/ui/BrandLogo';
import PasswordInput from '@/components/ui/PasswordInput';
import GoogleAuthButton from '@/components/auth/GoogleAuthButton';
import { AuthFormSkeleton } from '@/components/ui/Skeletons';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { refreshUser } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const oauthError = searchParams.get('error');
    if (oauthError) {
      Promise.resolve().then(() =>
        setError(`Sign-in was cancelled or failed (${oauthError}). Please try again.`)
      );
    }
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    clearAuthTokenCache();

    try {
      const { error: signInError } = await authClient.signIn.email({
        email: email.trim().toLowerCase(),
        password,
      });

      if (signInError) {
        setError(signInError.message || 'Invalid email or password.');
        return;
      }

      const liveUser = await refreshUser(true);
      broadcastAuthEvent('login');
      showToast('Welcome back!', 'success');

      if (liveUser?.role === 'admin') {
        router.replace('/dashboard/admin');
      } else if (liveUser?.role === 'seller' && liveUser?.sellerStatus === 'approved') {
        router.replace('/dashboard/seller');
      } else {
        router.replace('/dashboard/user');
      }
    } catch (err) {
      setError(err.message || 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-14">
      <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm dark:border-stone-800 dark:bg-stone-900">
        <div className="mb-6 space-y-3">
          <BrandLogo compact />
          <div>
            <h1 className="font-heading text-xl font-bold text-stone-900 dark:text-stone-50">
              Sign in to your account
            </h1>
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Access your buyer, seller, or admin dashboard
            </p>
          </div>
        </div>

        <GoogleAuthButton label="Continue with Google" />

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
          <span className="text-[11px] font-medium uppercase tracking-wider text-stone-400">or</span>
          <div className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
        </div>

        {error ? (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
            {error}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Email
            </label>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-orange-500 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Password
            </label>
            <PasswordInput
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-orange-600 py-3 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-stone-600 dark:text-stone-400">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="font-semibold text-orange-600 hover:underline dark:text-orange-400">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<AuthFormSkeleton />}>
      <LoginContent />
    </Suspense>
  );
}
