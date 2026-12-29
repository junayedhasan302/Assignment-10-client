'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';
import { APP_CONFIG } from '@/lib/config';
import { useToast } from '@/components/ui/ToastProvider';
import BrandLogo from '@/components/ui/BrandLogo';

export default function Footer() {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    showToast('Subscribed to Kena-Becha updates.', 'success');
    setEmail('');
  };

  return (
    <footer className="mt-auto border-t border-[#146359]/40 bg-[#0b2623] text-[#d4e7e2] dark:border-[#253630] dark:bg-[#081513]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-block">
              <BrandLogo inverted />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-stone-400">
              {APP_CONFIG.tagline}. Moderated listings, verified community sellers, and secure Stripe checkout.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow us on X"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-800 bg-stone-900 text-stone-300 hover:border-orange-500 hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-800 bg-stone-900 text-xs font-semibold text-stone-300 hover:border-orange-500 hover:text-white transition-colors"
              >
                FB
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-800 bg-stone-900 text-xs font-semibold text-stone-300 hover:border-orange-500 hover:text-white transition-colors"
              >
                IN
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Marketplace</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/listings" className="hover:text-orange-400 transition-colors">
                  Browse Listings
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-orange-400 transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/become-seller" className="hover:text-orange-400 transition-colors">
                  Become a Seller
                </Link>
              </li>
              <li>
                <Link href="/assistant" className="hover:text-orange-400 transition-colors">
                  AI Shopping Assistant
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-stone-400">
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-orange-500 shrink-0" />
                <span>Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-orange-500 shrink-0" />
                <span>support@kena-becha.local</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-orange-500 shrink-0" />
                <span>+880 1700-000000</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Newsletter</h4>
            <p className="mt-4 text-sm text-stone-400">
              Get weekly highlights on verified pre-owned deals and new categories.
            </p>
            <form onSubmit={handleNewsletter} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-stone-800 bg-stone-900 px-3 py-2 text-sm text-white placeholder:text-stone-500 focus:border-orange-500 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#e86a17] px-4 py-2 text-sm font-semibold text-white hover:bg-[#c9570f] shrink-0"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 border-t border-stone-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>
            &copy; {new Date().getFullYear()} {APP_CONFIG.name} ({APP_CONFIG.bengaliName}). All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/about" className="hover:text-stone-300">About</Link>
            <Link href="/contact" className="hover:text-stone-300">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
