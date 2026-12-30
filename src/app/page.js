'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  CreditCard,
  Layers,
  Recycle,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';
import ListingCard from '@/components/marketplace/ListingCard';
import {
  CategoryCardSkeleton,
  ListingCardSkeleton,
  SkeletonRegion,
} from '@/components/ui/Skeletons';
import { EmptyState, ErrorState } from '@/components/ui/States';
import AiAssistantWidget from '@/components/ai/AiAssistantWidget';
import ExchangeHeroScene from '@/components/home/ExchangeHeroScene';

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
        apiFetch('/api/listings?limit=8&sort=newest', { auth: false }),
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
    <MotionConfig reducedMotion="user">
      <div className="space-y-20 pb-20">
        {/* 1. Signature Hero Section — Restored Orange / Red / Yellow / Green Palette */}
        <section className="relative overflow-hidden border-b border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-950">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="lg:col-span-5 space-y-6"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1 text-xs font-semibold text-orange-700 dark:border-orange-900/60 dark:bg-orange-950/50 dark:text-orange-300">
                  <ShieldCheck className="h-3.5 w-3.5 text-green-600 dark:text-green-400" />
                  Kena-Becha (কেনা-বেচা) · Trusted Community
                </span>

                <h1 className="font-heading text-4xl font-extrabold tracking-tight text-stone-900 sm:text-5xl leading-[1.08] dark:text-stone-50">
                  Good Things Deserve a{' '}
                  <span className="text-orange-600 dark:text-orange-400">Second Life</span>.
                </h1>

                <p className="max-w-lg text-base text-stone-600 leading-relaxed dark:text-stone-300">
                  Buy and sell pre-loved products with confidence. Find something useful, give
                  unused items a new home, and make every exchange worthwhile.
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href="/listings"
                    className="inline-flex items-center gap-2 rounded-xl bg-orange-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-orange-700 shadow-sm transition-colors"
                  >
                    Explore Products
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/become-seller"
                    className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-[#fff4ec] px-6 py-3.5 text-sm font-semibold text-stone-900 hover:border-orange-500 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:border-orange-400 transition-colors"
                  >
                    <Store className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                    Start Selling
                  </Link>
                </div>

                {/* Honest trust strip — no fake metrics */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-medium text-stone-600 dark:text-stone-400">
                  <span className="inline-flex items-center gap-1.5">
                    <BadgeCheck className="h-4 w-4 text-green-600 dark:text-green-400" />
                    Verified Sellers
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CreditCard className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                    Stripe Checkout
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-red-600 dark:text-red-400" />
                    Gemini AI Finder
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="lg:col-span-7"
              >
                <ExchangeHeroScene />
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. Recently Listed Second-Hand Products */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                Fresh Arrivals
              </span>
              <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
                Recently Listed Pre-Owned Products
              </h2>
            </div>
            <Link
              href="/listings"
              className="text-sm font-semibold text-orange-600 hover:underline dark:text-orange-400"
            >
              Browse All &rarr;
            </Link>
          </div>

          {loading ? (
            <SkeletonRegion
              label="Loading recent listings..."
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {[1, 2, 3, 4].map((i) => (
                <ListingCardSkeleton key={i} />
              ))}
            </SkeletonRegion>
          ) : error ? (
            <ErrorState message={error} onRetry={loadHomeData} />
          ) : listings.length === 0 ? (
            <EmptyState
              title="No approved listings yet"
              description="Once approved sellers publish listings and an admin approves them, they will appear here."
              action={
                <Link
                  href="/become-seller"
                  className="rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white"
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

        {/* 3. Popular Categories */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
                Popular Categories
              </h2>
              <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
                Explore pre-owned products organized by category.
              </p>
            </div>
            <Link
              href="/categories"
              className="text-sm font-semibold text-orange-600 hover:underline dark:text-orange-400"
            >
              All Categories &rarr;
            </Link>
          </div>

          {loading ? (
            <SkeletonRegion
              label="Loading categories..."
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
            >
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <CategoryCardSkeleton key={i} />
              ))}
            </SkeletonRegion>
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
                  href={`/categories/${cat._id}`}
                  className="group rounded-2xl border border-stone-200 bg-white p-4 hover:border-orange-500 transition-all dark:border-stone-800 dark:bg-stone-900 dark:hover:border-orange-400"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors dark:bg-orange-950/50 dark:text-orange-400">
                    <Layers className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-heading text-sm font-bold text-stone-900 line-clamp-1 dark:text-stone-100">
                    {cat.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-stone-500 line-clamp-1 dark:text-stone-400">
                    {cat.description || 'Explore items'}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* 4. How Kena-Becha Works */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-stone-200 bg-white p-8 sm:p-12 dark:border-stone-800 dark:bg-stone-900">
            <div className="max-w-2xl">
              <h2 className="font-heading text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
                How Kena-Becha Works
              </h2>
              <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
                A transparent workflow built to protect every buyer and seller on Kena-Becha.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl bg-[#fffbf7] p-6 border border-stone-200 dark:bg-stone-950 dark:border-stone-800">
                <span className="inline-block rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-bold text-orange-700 dark:bg-orange-950 dark:text-orange-300">
                  Step 01
                </span>
                <h3 className="mt-3 font-heading text-base font-bold text-stone-900 dark:text-stone-100">
                  Browse or Ask AI
                </h3>
                <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
                  Filter approved listings by price, condition, and city—or ask the Gemini AI assistant.
                </p>
              </div>
              <div className="rounded-2xl bg-[#fffbf7] p-6 border border-stone-200 dark:bg-stone-950 dark:border-stone-800">
                <span className="inline-block rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-bold text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300">
                  Step 02
                </span>
                <h3 className="mt-3 font-heading text-base font-bold text-stone-900 dark:text-stone-100">
                  Pay Safely via Stripe
                </h3>
                <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
                  Checkout amounts are fetched from MongoDB and verified server-side after payment.
                </p>
              </div>
              <div className="rounded-2xl bg-[#fffbf7] p-6 border border-stone-200 dark:bg-stone-950 dark:border-stone-800">
                <span className="inline-block rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-bold text-green-800 dark:bg-green-950 dark:text-green-300">
                  Step 03
                </span>
                <h3 className="mt-3 font-heading text-base font-bold text-stone-900 dark:text-stone-100">
                  Receive &amp; Review
                </h3>
                <p className="mt-1.5 text-sm text-stone-600 dark:text-stone-400">
                  Track shipment, confirm delivery in your dashboard, and leave a verified review.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Why Reuse & Verified Sellers Matter */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-green-200 bg-green-50/70 p-6 space-y-2 dark:border-green-900/50 dark:bg-green-950/20">
              <Recycle className="h-7 w-7 text-green-600 dark:text-green-400" />
              <h3 className="font-heading text-lg font-bold text-stone-900 dark:text-stone-100">
                Circular Reuse
              </h3>
              <p className="text-sm text-stone-600 dark:text-stone-300">
                Extending the life of pre-owned electronics and essentials cuts waste and makes gear
                affordable for students and creators.
              </p>
            </div>
            <div className="rounded-2xl border border-orange-200 bg-orange-50/70 p-6 space-y-2 dark:border-orange-900/50 dark:bg-orange-950/20">
              <TrendingUp className="h-7 w-7 text-orange-600 dark:text-orange-400" />
              <h3 className="font-heading text-lg font-bold text-stone-900 dark:text-stone-100">
                Fair Community Value
              </h3>
              <p className="text-sm text-stone-600 dark:text-stone-300">
                Transparent condition grading (New, Like New, Good, Fair, Used) helps buyers and
                sellers agree on fair prices.
              </p>
            </div>
            <div className="rounded-2xl border border-red-200 bg-red-50/70 p-6 space-y-2 dark:border-red-900/50 dark:bg-red-950/20">
              <ShieldCheck className="h-7 w-7 text-red-600 dark:text-red-400" />
              <h3 className="font-heading text-lg font-bold text-stone-900 dark:text-stone-100">
                Accountability First
              </h3>
              <p className="text-sm text-stone-600 dark:text-stone-300">
                Only approved sellers can publish, and only buyers with delivered orders can leave
                verified ratings.
              </p>
            </div>
          </div>
        </section>

        {/* 6. AI Shopping Assistant */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-800 dark:bg-yellow-950/60 dark:text-yellow-300">
                <Sparkles className="h-3.5 w-3.5" />
                Smart Discovery
              </span>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-50">
                Not sure what fits your budget? Ask our AI Assistant.
              </h2>
              <p className="text-sm text-stone-600 leading-relaxed dark:text-stone-400">
                Our Gemini-powered assistant searches only real, approved listings in our database—never
                inventing prices or availability.
              </p>
            </div>
            <div className="lg:col-span-7">
              <AiAssistantWidget />
            </div>
          </div>
        </section>

        {/* 7. Final Selling CTA */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-stone-900 px-8 py-12 text-center text-white sm:px-12 border border-stone-800">
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">
              Ready to give your unused items a second life on{' '}
              <span className="text-orange-400">Kena-Becha</span>?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-stone-300">
              Apply as a community seller, submit your listings for moderation, and manage orders from
              your seller dashboard.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/become-seller"
                className="rounded-xl bg-orange-600 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-500 transition-colors"
              >
                Become a Seller
              </Link>
              <Link
                href="/listings"
                className="rounded-xl border border-stone-700 px-6 py-3 text-sm font-semibold text-white hover:bg-stone-800 transition-colors"
              >
                Browse Marketplace
              </Link>
            </div>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
