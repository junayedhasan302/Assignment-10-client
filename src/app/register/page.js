'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Store, UserPlus } from 'lucide-react';
import { authClient, clearAuthTokenCache } from '@/lib/auth-client';
import { broadcastAuthEvent } from '@/lib/auth-sync';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';
import BrandLogo from '@/components/ui/BrandLogo';
import PasswordInput from '@/components/ui/PasswordInput';
import ProfileImageUploader from '@/components/ui/ProfileImageUploader';
import GoogleAuthButton from '@/components/auth/GoogleAuthButton';

export default function RegisterPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const { showToast } = useToast();

  const [accountType, setAccountType] = useState('user');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [profileImage, setProfileImage] = useState('');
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
        if (profileImage) {
          await apiFetch('/api/users/profile/avatar', {
            method: 'POST',
            body: profileImage.startsWith('http') ? { imageUrl: profileImage } : { imageData: profileImage },
          }).catch(() => {});
        }
        await refreshUser(true);
        broadcastAuthEvent('login');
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
        if (profileImage) {
          await apiFetch('/api/users/profile/avatar', {
            method: 'POST',
            body: profileImage.startsWith('http') ? { imageUrl: profileImage } : { imageData: profileImage },
          }).catch(() => {});
        }
        await refreshUser(true);
        broadcastAuthEvent('login');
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
      <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm dark:border-stone-800 dark:bg-stone-900">
        <div className="mb-5 space-y-3">
          <BrandLogo compact />
          <div>
            <h1 className="font-heading text-2xl font-bold text-stone-900 dark:text-stone-50">
              Create your account
            </h1>
            <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
              Join as a Buyer (active immediately) or apply as a Seller (pending admin approval).
            </p>
          </div>
        </div>

        <GoogleAuthButton label="Continue with Google" />

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
          <span className="text-[11px] font-medium uppercase tracking-wider text-stone-400">or</span>
          <div className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setAccountType('user')}
            className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold transition-colors ${
              accountType === 'user'
                ? 'border-orange-600 bg-orange-600 text-white'
                : 'border-stone-200 bg-stone-50 text-stone-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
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
                ? 'border-orange-600 bg-orange-600 text-white'
                : 'border-stone-200 bg-stone-50 text-stone-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200'
            }`}
          >
            <Store className="h-4 w-4" />
            Seller Account
          </button>
        </div>

        {error ? (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300">
            {error}
          </div>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-2">
              Profile Photo (Optional)
            </label>
            <ProfileImageUploader
              mode="deferred"
              currentImage={profileImage}
              userName={name || 'New User'}
              onSelect={setProfileImage}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-orange-500 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
            />
          </div>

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
              className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-orange-500 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Password (min 6 characters)
            </label>
            <PasswordInput
              required
              minLength={6}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {accountType === 'seller' ? (
            <>
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Business Name
                </label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-orange-500 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Business Description
                </label>
                <textarea
                  rows={3}
                  value={businessDescription}
                  onChange={(e) => setBusinessDescription(e.target.value)}
                  className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-orange-500 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
                />
              </div>
            </>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-orange-600 py-3 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Creating account...' : accountType === 'seller' ? 'Register as Seller' : 'Register as Buyer'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-stone-600 dark:text-stone-400">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-orange-600 hover:underline dark:text-orange-400">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
