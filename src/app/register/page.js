'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Store, UserPlus } from 'lucide-react';
import { authClient, clearAuthTokenCache } from '@/lib/auth-client';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';

export default function RegisterPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const { showToast } = useToast();

  const [accountType, setAccountType] = useState('user');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessDescription, setBusinessDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    clearAuthTokenCache();

    try {
      if (accountType === 'user') {
        const { error: signUpError } = await authClient.signUp.email({
          name: name.trim(),
          email: email.trim().toLowerCase(),
          password,
        });
        if (signUpError) {
          setError(signUpError.message || 'Registration failed.');
          return;
        }
        await refreshUser(true);
        showToast('Buyer account created!', 'success');
        router.replace('/dashboard/user');
      } else {
        await apiFetch('/api/auth/register-seller', {
          method: 'POST',
          auth: false,
          body: {
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password,
            businessName: businessName.trim(),
            businessDescription: businessDescription.trim(),
          },
        });
        await authClient.signIn.email({
          email: email.trim().toLowerCase(),
          password,
        });
        await refreshUser(true);
        showToast('Seller account registered and pending admin approval.', 'success');
        router.replace('/dashboard/user');
      }
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-12">
      <div className="rounded-2xl border border-[#e5e0d8] bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-zinc-900">Join kena-becha (কেনা-বেচা)</h1>
        <p className="mt-1 text-xs text-zinc-500">
          Create a Buyer account (active immediately) or apply as a Seller (pending admin approval).
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setAccountType('user')}
            className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold transition-colors ${
              accountType === 'user'
                ? 'border-[#0f3d3e] bg-[#0f3d3e] text-white'
                : 'border-[#e5e0d8] bg-[#faf8f5] text-zinc-700'
            }`}
          >
            <UserPlus className="h-4 w-4" />
            Buyer Account
          </button>
          <button
            type="button"
            onClick={() => setAccountType('seller')}
            className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold transition-colors ${
              accountType === 'seller'
                ? 'border-[#0f3d3e] bg-[#0f3d3e] text-white'
                : 'border-[#e5e0d8] bg-[#faf8f5] text-zinc-700'
            }`}
          >
            <Store className="h-4 w-4" />
            Seller Account
          </button>
        </div>

        {error ? (
          <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700">
            {error}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-[#e5e0d8] px-3.5 py-2.5 text-sm focus:border-[#0f3d3e] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[#e5e0d8] px-3.5 py-2.5 text-sm focus:border-[#0f3d3e] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1">
              Password (min 6 characters)
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-[#e5e0d8] px-3.5 py-2.5 text-sm focus:border-[#0f3d3e] focus:outline-none"
            />
          </div>

          {accountType === 'seller' ? (
            <>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">Business Name</label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full rounded-xl border border-[#e5e0d8] px-3.5 py-2.5 text-sm focus:border-[#0f3d3e] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Business Description
                </label>
                <textarea
                  rows={3}
                  value={businessDescription}
                  onChange={(e) => setBusinessDescription(e.target.value)}
                  className="w-full rounded-xl border border-[#e5e0d8] px-3.5 py-2.5 text-sm focus:border-[#0f3d3e] focus:outline-none"
                />
              </div>
            </>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#0f3d3e] py-3 text-sm font-semibold text-white hover:bg-[#0a2c2d] disabled:opacity-50"
          >
            {loading ? 'Creating account...' : accountType === 'seller' ? 'Register as Seller' : 'Register as Buyer'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-zinc-600">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-[#0f3d3e] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
