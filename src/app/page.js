'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  CreditCard,
  Layers,
  ShieldCheck,
  Sparkles,
  Star,
  Store,
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';
import ListingCard from '@/components/marketplace/ListingCard';
import { ListingCardSkeleton } from '@/components/ui/Skeletons';
import { EmptyState, ErrorState } from '@/components/ui/States';
import AiAssistantWidget from '@/components/ai/AiAssistantWidget';

export default function HomePage() {
  const { user, isAuthenticated, refreshUser } = useAuth();
  const { showToast } = useToast();
  const [listings, setListings] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadHomeData = async () => {
    setLoading(true);
    setError('');
    try {
      const [listingsRes, categoriesRes] = await Promise.all([
        apiFetch('/api/listings?limit=8&sort=popular', { auth: false }),
        apiFetch('/api/categories', { auth: false }),
      ]);
      setListings(listingsRes.data?.listings || []);
      setCategories(categoriesRes.data?.categories || []);
    } catch (err) {
      setError(err.message || 'Unable to load marketplace data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    Promise.resolve().then(() => loadHomeData());
  }, []);

  const handleToggleWishlist = async (listingId) => {
    if (!isAuthenticated) {
      showToast('Please login to save listings to your wishlist.', 'info');
      return;
    }
    try {
      const res = await apiFetch(`/api/users/wishlist/${listingId}`, { method: 'POST' });
      await refreshUser();
      showToast(res.message, 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const wishlist = user?.wishlist || [];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#e5e0d8] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-[#0f3d3e]">
                <ShieldCheck className="h-3.5 w-3.5" />
                kena-becha (কেনা-বেচা) · Moderated Community Marketplace
              </span>

              <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl leading-[1.1]">
                Buy and sell pre-owned gear with{' '}
                <span className="text-[#0f3d3e]">verified trust</span>.
              </h1>

              <p className="max-w-xl text-base sm:text-lg text-zinc-600 leading-relaxed">
                Every seller is reviewed, every listing is moderated before going live, and every
                checkout is verified server-side through Stripe.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/listings"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0f3d3e] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0a2c2d] transition-colors"
                >
                  Explore Listings
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/become-seller"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#e5e0d8] bg-[#faf8f5] px-6 py-3.5 text-sm font-semibold text-zinc-900 hover:border-[#0f3d3e] transition-colors"
                >
                  <Store className="h-4 w-4 text-amber-600" />
                  Start Selling
                </Link>
              </div>
            </motion.div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[#e5e0d8] bg-[#faf8f5] p-5 space-y-2">
                <BadgeCheck className="h-6 w-6 text-[#0f3d3e]" />
                <h3 className="text-sm font-semibold text-zinc-900">Verified Sellers</h3>
                <p className="text-xs text-zinc-600">
                  Admin-reviewed seller applications before any listing can be published.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e5e0d8] bg-[#faf8f5] p-5 space-y-2">
                <ShieldCheck className="h-6 w-6 text-amber-600" />
                <h3 className="text-sm font-semibold text-zinc-900">Moderated Listings</h3>
                <p className="text-xs text-zinc-600">
                  Listings stay pending until checked for accuracy and condition clarity.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e5e0d8] bg-[#faf8f5] p-5 space-y-2">
                <CreditCard className="h-6 w-6 text-[#0f3d3e]" />
                <h3 className="text-sm font-semibold text-zinc-900">Stripe Checkout</h3>
                <p className="text-xs text-zinc-600">
                  Server-verified prices and idempotent checkout confirmation.
                </p>
              </div>
              <div className="rounded-2xl border border-[#e5e0d8] bg-[#faf8f5] p-5 space-y-2">
                <Sparkles className="h-6 w-6 text-amber-600" />
                <h3 className="text-sm font-semibold text-zinc-900">Gemini AI Finder</h3>
                <p className="text-xs text-zinc-600">
                  Ask in plain language and get real database-matched recommendations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900">Popular Categories</h2>
            <p className="mt-1 text-sm text-zinc-600">Browse pre-owned products organized by category.</p>
          </div>
          <Link href="/categories" className="text-sm font-semibold text-[#0f3d3e] hover:underline">
            All Categories &rarr;
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-24 rounded-2xl bg-zinc-200 animate-pulse" />
            ))}
          </div>
        ) : categories.length === 0 ? (
          <EmptyState
            title="No categories published yet"
            description="Categories created by the marketplace admin will appear here automatically."
          />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.slice(0, 6).map((cat) => (
              <Link
                key={cat._id}
                href={`/listings?categoryId=${cat._id}`}
                className="group rounded-2xl border border-[#e5e0d8] bg-white p-4 hover:border-[#0f3d3e] transition-all"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#faf8f5] text-[#0f3d3e] group-hover:bg-[#0f3d3e] group-hover:text-white transition-colors">
                  <Layers className="h-5 w-5" />
                </div>
                <h3 className="mt-3 text-sm font-semibold text-zinc-900 line-clamp-1">{cat.name}</h3>
                <p className="mt-0.5 text-xs text-zinc-500 line-clamp-1">
                  {cat.description || 'Explore items'}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Featured & Approved Listings */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900">Marketplace Listings</h2>
            <p className="mt-1 text-sm text-zinc-600">
              Approved pre-owned items from verified community sellers.
            </p>
          </div>
          <Link href="/listings" className="text-sm font-semibold text-[#0f3d3e] hover:underline">
            Browse All &rarr;
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <ListingCardSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <ErrorState message={error} onRetry={loadHomeData} />
        ) : listings.length === 0 ? (
          <EmptyState
            title="No approved listings yet"
            description="Once approved sellers publish listings and an admin approves them, they will appear here."
            action={
              <Link
                href="/become-seller"
                className="rounded-xl bg-[#0f3d3e] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Become a Seller
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {listings.map((item) => (
              <ListingCard
                key={item._id}
                listing={item}
                isWishlisted={wishlist.includes(item._id)}
                onToggleWishlist={handleToggleWishlist}
              />
            ))}
          </div>
        )}
      </section>

      {/* How It Works & Trust */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#e5e0d8] bg-white p-8 sm:p-12">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900">How It Works</h2>
            <p className="mt-2 text-sm text-zinc-600">
              A transparent workflow designed to protect both buyers and sellers.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-[#faf8f5] p-6 border border-[#e5e0d8]">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">Step 01</span>
              <h3 className="mt-2 text-base font-semibold text-zinc-900">Browse or Ask AI</h3>
              <p className="mt-1.5 text-sm text-zinc-600">
                Filter approved listings by price, condition, and city—or ask the Gemini AI assistant.
              </p>
            </div>
            <div className="rounded-2xl bg-[#faf8f5] p-6 border border-[#e5e0d8]">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">Step 02</span>
              <h3 className="mt-2 text-base font-semibold text-zinc-900">Pay Safely via Stripe</h3>
              <p className="mt-1.5 text-sm text-zinc-600">
                Checkout amounts are fetched directly from MongoDB and verified server-side after payment.
              </p>
            </div>
            <div className="rounded-2xl bg-[#faf8f5] p-6 border border-[#e5e0d8]">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">Step 03</span>
              <h3 className="mt-2 text-base font-semibold text-zinc-900">Receive & Review</h3>
              <p className="mt-1.5 text-sm text-zinc-600">
                Track shipment, confirm delivery in your dashboard, and leave a verified review.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Shopping Assistant */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
              <Star className="h-3.5 w-3.5" />
              Smart Discovery
            </span>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-900">
              Not sure what fits your budget? Ask our AI Assistant.
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Our Gemini-powered assistant searches only real, approved listings in our database—never
              inventing prices or availability.
            </p>
          </div>
          <div className="lg:col-span-7">
            <AiAssistantWidget />
          </div>
        </div>
      </section>

      {/* Final Selling CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#0f3d3e] px-8 py-12 text-center text-white sm:px-12">
          <h2 className="text-2xl font-bold sm:text-3xl">Ready to turn unused items into cash?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-emerald-100">
            Apply as a community seller, submit your listings for moderation, and manage orders from
            your seller dashboard.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/become-seller"
              className="rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-amber-400 transition-colors"
            >
              Become a Seller
            </Link>
            <Link
              href="/listings"
              className="rounded-xl border border-emerald-700 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-900 transition-colors"
            >
              Browse Marketplace
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
