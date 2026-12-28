'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogIn } from 'lucide-react';
import { authClient, clearAuthTokenCache } from '@/lib/auth-client';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';

export default function LoginPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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
    <div className="mx-auto flex max-w-md flex-col px-4 py-16">
      <div className="rounded-2xl border border-[#e5e0d8] bg-white p-8 shadow-sm">
        <div className="flex items-center gap-2.5 mb-6">
          <div className="rounded-xl bg-[#0f3d3e] p-2.5 text-white">
            <LogIn className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-900">Sign In to kena-becha</h1>
            <p className="text-xs text-zinc-500">কেনা-বেচা &middot; Access your buyer, seller, or admin dashboard</p>
          </div>
        </div>

        {error ? (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700">
            {error}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#e5e0d8] px-3.5 py-2.5 text-sm focus:border-[#0f3d3e] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-xl border border-[#e5e0d8] px-3.5 py-2.5 text-sm focus:border-[#0f3d3e] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#0f3d3e] py-3 text-sm font-semibold text-white hover:bg-[#0a2c2d] disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-zinc-600">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="font-semibold text-[#0f3d3e] hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
