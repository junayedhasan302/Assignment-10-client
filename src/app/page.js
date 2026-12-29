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
import { ListingCardSkeleton } from '@/components/ui/Skeletons';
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
        {/* 1. Signature Hero Section */}
        <section className="relative overflow-hidden border-b border-[#dfd7c8] bg-gradient-to-b from-[#ffffff] via-[#f7f3eb] to-[#f7f3eb] dark:border-[#253630] dark:from-[#0f1a17] dark:via-[#0d1412] dark:to-[#0d1412]">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="lg:col-span-6 space-y-6"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[#0f4c45]/20 bg-[#0f4c45]/8 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#0f4c45] uppercase dark:border-teal-400/25 dark:bg-teal-400/10 dark:text-teal-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Buy Smart. Sell Better.
                </span>

                <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[#17211e] sm:text-5xl lg:text-[3.4rem] leading-[1.08] dark:text-[#f7f3eb]">
                  Good things deserve a{' '}
                  <span className="text-[#0f4c45] dark:text-teal-300">second life</span>.
                </h1>

                <p className="max-w-xl text-base sm:text-lg text-[#4b5a55] leading-relaxed dark:text-[#a4b5af]">
                  Discover quality pre-owned products on <strong className="font-semibold text-[#17211e] dark:text-[#f7f3eb]">Kena-Becha</strong> (কেনা-বেচা). Every seller is reviewed, every listing is moderated, and every checkout is verified server-side.
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href="/listings"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0f4c45] px-6 py-3.5 text-sm font-semibold text-[#f7f3eb] hover:bg-[#0b3934] shadow-sm transition-colors dark:bg-teal-600 dark:hover:bg-teal-500"
                  >
                    Explore Products
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/become-seller"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#dfd7c8] bg-white px-6 py-3.5 text-sm font-semibold text-[#17211e] hover:border-[#e86a17] dark:border-[#253630] dark:bg-[#15201c] dark:text-[#f7f3eb] dark:hover:border-orange-400 transition-colors"
                  >
                    <Store className="h-4 w-4 text-[#e86a17] dark:text-orange-400" />
                    Start Selling
                  </Link>
                </div>

                {/* Compact honest trust strip (no fake stats) */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-medium text-[#4b5a55] dark:text-[#a4b5af]">
                  <span className="inline-flex items-center gap-1.5">
                    <BadgeCheck className="h-4 w-4 text-[#0f4c45] dark:text-teal-300" />
                    Approved Sellers
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CreditCard className="h-4 w-4 text-[#e86a17] dark:text-orange-400" />
                    Stripe Checkout
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4 text-[#0f4c45] dark:text-teal-300" />
                    Gemini AI Finder
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="lg:col-span-6"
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
              <span className="text-xs font-bold uppercase tracking-wider text-[#e86a17] dark:text-orange-400">
                Fresh Arrivals
              </span>
              <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight text-[#17211e] dark:text-[#f7f3eb]">
                Recently Listed Pre-Owned Products
              </h2>
            </div>
            <Link
              href="/listings"
              className="text-sm font-semibold text-[#0f4c45] hover:underline dark:text-teal-300"
            >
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
                  className="rounded-xl bg-[#0f4c45] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0b3934]"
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
              <h2 className="font-heading text-2xl font-bold tracking-tight text-[#17211e] dark:text-[#f7f3eb]">
                Popular Categories
              </h2>
              <p className="mt-1 text-sm text-[#4b5a55] dark:text-[#a4b5af]">
                Explore pre-owned products organized by category.
              </p>
            </div>
            <Link
              href="/categories"
              className="text-sm font-semibold text-[#0f4c45] hover:underline dark:text-teal-300"
            >
              All Categories &rarr;
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-24 rounded-2xl bg-[#ede6d8] dark:bg-[#15201c] animate-pulse" />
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
                  href={`/categories/${cat._id}`}
                  className="group rounded-2xl border border-[#dfd7c8] bg-white p-4 hover:border-[#0f4c45] transition-all dark:border-[#253630] dark:bg-[#15201c] dark:hover:border-teal-400"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0f4c45]/10 text-[#0f4c45] group-hover:bg-[#0f4c45] group-hover:text-[#f7f3eb] transition-colors dark:bg-teal-400/15 dark:text-teal-300">
                    <Layers className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 font-heading text-sm font-bold text-[#17211e] line-clamp-1 dark:text-[#f7f3eb]">
                    {cat.name}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#4b5a55] line-clamp-1 dark:text-[#a4b5af]">
                    {cat.description || 'Explore items'}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* 4. How Kena-Becha Works (real Stripe/order workflow) */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#dfd7c8] bg-white p-8 sm:p-12 dark:border-[#253630] dark:bg-[#15201c]">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0f4c45] dark:text-teal-300">
                Simple &amp; Verified
              </span>
              <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight text-[#17211e] dark:text-[#f7f3eb]">
                How Kena-Becha Works
              </h2>
              <p className="mt-2 text-sm text-[#4b5a55] dark:text-[#a4b5af]">
                A transparent workflow built to protect every buyer and seller on Kena-Becha.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl bg-[#f7f3eb] p-6 border border-[#dfd7c8] dark:bg-[#0d1412] dark:border-[#253630]">
                <span className="inline-block rounded-full bg-[#0f4c45]/12 px-2.5 py-0.5 text-xs font-bold text-[#0f4c45] dark:bg-teal-400/15 dark:text-teal-300">
                  Step 01
                </span>
                <h3 className="mt-3 font-heading text-base font-bold text-[#17211e] dark:text-[#f7f3eb]">
                  Browse or Ask AI
                </h3>
                <p className="mt-1.5 text-sm text-[#4b5a55] dark:text-[#a4b5af]">
                  Filter approved listings by price, condition, and city—or ask the Gemini AI assistant.
                </p>
              </div>
              <div className="rounded-2xl bg-[#f7f3eb] p-6 border border-[#dfd7c8] dark:bg-[#0d1412] dark:border-[#253630]">
                <span className="inline-block rounded-full bg-[#e86a17]/15 px-2.5 py-0.5 text-xs font-bold text-[#c9570f] dark:bg-orange-400/15 dark:text-orange-300">
                  Step 02
                </span>
                <h3 className="mt-3 font-heading text-base font-bold text-[#17211e] dark:text-[#f7f3eb]">
                  Pay Safely via Stripe
                </h3>
                <p className="mt-1.5 text-sm text-[#4b5a55] dark:text-[#a4b5af]">
                  Checkout amounts are fetched from MongoDB and verified server-side after payment.
                </p>
              </div>
              <div className="rounded-2xl bg-[#f7f3eb] p-6 border border-[#dfd7c8] dark:bg-[#0d1412] dark:border-[#253630]">
                <span className="inline-block rounded-full bg-[#0f4c45]/12 px-2.5 py-0.5 text-xs font-bold text-[#0f4c45] dark:bg-teal-400/15 dark:text-teal-300">
                  Step 03
                </span>
                <h3 className="mt-3 font-heading text-base font-bold text-[#17211e] dark:text-[#f7f3eb]">
                  Receive &amp; Review
                </h3>
                <p className="mt-1.5 text-sm text-[#4b5a55] dark:text-[#a4b5af]">
                  Track shipment, confirm delivery in your dashboard, and leave a verified review.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Why Buy Second-Hand on Kena-Becha */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-[#0f4c45]/20 bg-[#e6f0ed] p-6 space-y-2 dark:border-teal-900/50 dark:bg-[#102420]">
              <Recycle className="h-7 w-7 text-[#0f4c45] dark:text-teal-300" />
              <h3 className="font-heading text-lg font-bold text-[#17211e] dark:text-[#f7f3eb]">
                Circular Reuse
              </h3>
              <p className="text-sm text-[#4b5a55] dark:text-[#b7c7c1]">
                Extending the life of pre-owned electronics and essentials cuts waste and makes gear
                affordable for students and creators.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e86a17]/25 bg-[#fdf1e7] p-6 space-y-2 dark:border-orange-900/40 dark:bg-[#231710]">
              <TrendingUp className="h-7 w-7 text-[#e86a17] dark:text-orange-400" />
              <h3 className="font-heading text-lg font-bold text-[#17211e] dark:text-[#f7f3eb]">
                Fair Community Value
              </h3>
              <p className="text-sm text-[#4b5a55] dark:text-[#cbb9ad]">
                Transparent condition grading (New, Like New, Good, Fair, Used) helps buyers and
                sellers agree on fair prices.
              </p>
            </div>
            <div className="rounded-2xl border border-[#dfd7c8] bg-white p-6 space-y-2 dark:border-[#253630] dark:bg-[#15201c]">
              <ShieldCheck className="h-7 w-7 text-[#0f4c45] dark:text-teal-300" />
              <h3 className="font-heading text-lg font-bold text-[#17211e] dark:text-[#f7f3eb]">
                Accountability First
              </h3>
              <p className="text-sm text-[#4b5a55] dark:text-[#a4b5af]">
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
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e86a17]/15 px-3 py-1 text-xs font-bold text-[#c9570f] dark:bg-orange-400/15 dark:text-orange-300">
                <Sparkles className="h-3.5 w-3.5" />
                Smart Discovery
              </span>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-[#17211e] dark:text-[#f7f3eb]">
                Not sure what fits your budget? Ask our AI Assistant.
              </h2>
              <p className="text-sm text-[#4b5a55] leading-relaxed dark:text-[#a4b5af]">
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
          <div className="rounded-3xl bg-[#0f4c45] px-8 py-12 text-center text-[#f7f3eb] sm:px-12 border border-[#146359]">
            <h2 className="font-heading text-2xl font-bold sm:text-3xl">
              Ready to give your unused items a second life on{' '}
              <span className="text-[#f5b841]">Kena-Becha</span>?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#d4e7e2]">
              Apply as a community seller, submit your listings for moderation, and manage orders from
              your seller dashboard.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/become-seller"
                className="rounded-xl bg-[#e86a17] px-6 py-3 text-sm font-semibold text-white hover:bg-[#c9570f] transition-colors"
              >
                Become a Seller
              </Link>
              <Link
                href="/listings"
                className="rounded-xl border border-[#f7f3eb]/30 px-6 py-3 text-sm font-semibold text-[#f7f3eb] hover:bg-[#f7f3eb]/10 transition-colors"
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
