'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Store } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';

export default function BecomeSellerPage() {
  const { user, isAuthenticated, isApprovedSeller, isPendingSeller, refreshUser } = useAuth();
  const { showToast } = useToast();

  const [businessName, setBusinessName] = useState('');
  const [businessDescription, setBusinessDescription] = useState('');
  const [nidOrDocument, setNidOrDocument] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleApply = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await apiFetch('/api/seller-applications', {
        method: 'POST',
        body: {
          businessName: businessName.trim(),
          businessDescription: businessDescription.trim(),
          nidOrDocument: nidOrDocument.trim(),
        },
      });
      await refreshUser();
      showToast('Seller application submitted for admin review!', 'success');
      setBusinessName('');
      setBusinessDescription('');
      setNidOrDocument('');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-[#e5e0d8] bg-white p-8 space-y-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#0f3d3e] p-3 text-white">
            <Store className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-zinc-900">Become a Verified Seller</h1>
            <p className="text-xs text-zinc-500">
              Submit your business details for admin approval before publishing listings.
            </p>
          </div>
        </div>

        {!isAuthenticated ? (
          <div className="rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-6 space-y-3">
            <p className="text-sm text-zinc-700">
              You can register directly as a Seller or sign in with an existing buyer account to apply.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/register" className="rounded-xl bg-[#0f3d3e] px-5 py-2.5 text-sm font-semibold text-white">
                Register as Seller
              </Link>
              <Link href="/login" className="rounded-xl border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800">
                Sign In
              </Link>
            </div>
          </div>
        ) : isApprovedSeller ? (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 space-y-3">
            <p className="text-sm font-semibold text-emerald-900">
              Your seller account is approved!
            </p>
            <Link href="/dashboard/seller" className="inline-block rounded-xl bg-[#0f3d3e] px-5 py-2.5 text-sm font-semibold text-white">
              Go to Seller Dashboard
            </Link>
          </div>
        ) : isPendingSeller ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
            <p className="text-sm font-semibold text-amber-900">Application Pending Review</p>
            <p className="mt-1 text-xs text-amber-800">
              Your seller application is currently awaiting admin approval. You can still browse and purchase items as a buyer.
            </p>
          </div>
        ) : user?.role === 'admin' ? (
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6 text-sm text-zinc-700">
            Admin accounts manage seller applications from the Admin Dashboard.
          </div>
        ) : (
          <form onSubmit={handleApply} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">Business Name</label>
              <input
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Dhaka Pre-Owned Electronics"
                className="w-full rounded-xl border border-[#e5e0d8] px-3.5 py-2.5 text-sm focus:border-[#0f3d3e] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">Business Description</label>
              <textarea
                rows={3}
                required
                value={businessDescription}
                onChange={(e) => setBusinessDescription(e.target.value)}
                placeholder="Describe what pre-owned products you plan to sell..."
                className="w-full rounded-xl border border-[#e5e0d8] px-3.5 py-2.5 text-sm focus:border-[#0f3d3e] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-zinc-700 mb-1">
                NID / Verification Document Reference
              </label>
              <input
                type="text"
                value={nidOrDocument}
                onChange={(e) => setNidOrDocument(e.target.value)}
                placeholder="Document reference or ID number"
                className="w-full rounded-xl border border-[#e5e0d8] px-3.5 py-2.5 text-sm focus:border-[#0f3d3e] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-[#0f3d3e] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0a2c2d] disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : 'Submit Seller Application'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
