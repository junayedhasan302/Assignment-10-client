'use client';

import Link from 'next/link';
import { Info, MapPin, MessageSquare, ShieldCheck, Store } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5 space-y-5">
          <h1 className="text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
            Contact Support
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
            Have questions about an order, seller verification, or listing moderation? Review the current support status below.
          </p>
          <div className="space-y-3 text-sm text-stone-700 dark:text-stone-300 pt-2">
            <p className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-orange-600 dark:text-orange-400 shrink-0" />
              <span>Dhaka, Bangladesh</span>
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-5">
          <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200">
            <Info className="h-5 w-5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
            <div className="space-y-1">
              <p className="font-semibold">Support contact details not yet configured</p>
              <p className="text-xs leading-relaxed text-amber-800 dark:text-amber-300">
                A verified support email address, phone number, and backend contact-form submission endpoint are not yet configured for this deployment. No message is stored or sent from this page.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
              Helpful Marketplace Resources
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Link
                href="/assistant"
                className="flex flex-col gap-1.5 rounded-xl border border-stone-200 dark:border-stone-800 p-3.5 hover:border-orange-500 transition-colors"
              >
                <MessageSquare className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                <span className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                  AI Assistant
                </span>
                <span className="text-[11px] text-stone-500 dark:text-stone-400">
                  Ask about orders, checkout, or listings.
                </span>
              </Link>
              <Link
                href="/become-seller"
                className="flex flex-col gap-1.5 rounded-xl border border-stone-200 dark:border-stone-800 p-3.5 hover:border-orange-500 transition-colors"
              >
                <Store className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                <span className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                  Seller Onboarding
                </span>
                <span className="text-[11px] text-stone-500 dark:text-stone-400">
                  Apply or check seller requirements.
                </span>
              </Link>
              <Link
                href="/listings"
                className="flex flex-col gap-1.5 rounded-xl border border-stone-200 dark:border-stone-800 p-3.5 hover:border-orange-500 transition-colors"
              >
                <ShieldCheck className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                <span className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                  Browse Listings
                </span>
                <span className="text-[11px] text-stone-500 dark:text-stone-400">
                  Explore approved community items.
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
