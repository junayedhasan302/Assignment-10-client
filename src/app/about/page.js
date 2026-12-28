import Link from 'next/link';
import { BadgeCheck, CreditCard, ShieldCheck, Sparkles } from 'lucide-react';
import { APP_CONFIG } from '@/lib/config';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 sm:text-4xl">
          About {APP_CONFIG.name} ({APP_CONFIG.bengaliName})
        </h1>
        <p className="text-base text-stone-600 dark:text-stone-400 leading-relaxed max-w-3xl">
          {APP_CONFIG.name} ({APP_CONFIG.bengaliName}) is a community-driven marketplace for buying and selling quality
          pre-owned products. Built with a moderation-first workflow, every seller application and
          listing is reviewed before reaching buyers.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-2">
          <BadgeCheck className="h-6 w-6 text-orange-600 dark:text-orange-400" />
          <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">Verified Community Sellers</h2>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Sellers undergo application review before gaining publishing access.
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-2">
          <ShieldCheck className="h-6 w-6 text-amber-600" />
          <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">Moderated Listings</h2>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Every newly submitted item enters a pending queue for admin approval.
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-2">
          <CreditCard className="h-6 w-6 text-orange-600 dark:text-orange-400" />
          <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">Server-Verified Payments</h2>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Stripe Checkout sessions are verified against MongoDB records on the backend.
          </p>
        </div>
        <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-2">
          <Sparkles className="h-6 w-6 text-amber-600" />
          <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">AI Shopping Assistant</h2>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Gemini AI recommends only real, approved listings from our live catalog.
          </p>
        </div>
      </div>

      <div className="flex gap-3">
        <Link href="/listings" className="rounded-xl bg-orange-600 hover:bg-orange-700 px-5 py-3 text-sm font-semibold text-white">
          Browse Listings
        </Link>
        <Link href="/contact" className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 px-5 py-3 text-sm font-semibold text-stone-800 dark:text-stone-200">
          Contact Us
        </Link>
      </div>
    </div>
  );
}
