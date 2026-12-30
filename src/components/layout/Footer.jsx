'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, MapPin } from 'lucide-react';
import { FaFacebook, FaGithub, FaGlobe, FaInstagram, FaLinkedin, FaXTwitter } from 'react-icons/fa6';
import { APP_CONFIG } from '@/lib/config';
import BrandLogo from '@/components/ui/BrandLogo';

const DEVELOPER_LINKS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/jhjunayed/',
    label: 'Visit developer profile on Instagram',
    icon: FaInstagram,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/junayed.hasan.302',
    label: 'Visit developer profile on Facebook',
    icon: FaFacebook,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/junayet-hasan-jh/',
    label: 'Visit developer profile on LinkedIn',
    icon: FaLinkedin,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/junayedhasan302',
    label: 'Visit developer profile on GitHub',
    icon: FaGithub,
  },
  {
    name: 'Portfolio',
    href: 'https://junayed-hasan.vercel.app/',
    label: 'Visit developer portfolio website',
    icon: FaGlobe,
  },
  {
    name: 'X',
    href: 'https://x.com/junayed_jh',
    label: 'Visit developer profile on X',
    icon: FaXTwitter,
  },
];

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState({ type: '', message: '' });

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmed || !emailPattern.test(trimmed)) {
      setNewsletterStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
      });
      return;
    }
    setNewsletterStatus({
      type: 'info',
      message:
        'UI preview only — newsletter subscription backend is not configured yet, so no email was stored or sent.',
    });
    setNewsletterEmail('');
  };

  return (
    <footer className="mt-auto border-t border-stone-200 bg-stone-950 text-stone-300 dark:border-stone-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-block">
              <BrandLogo inverted />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-stone-400">
              {APP_CONFIG.tagline}. Moderated listings, verified community sellers, and secure Stripe checkout.
            </p>
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                Connect with the Developer
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5">
                {DEVELOPER_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      title={item.name}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-800 bg-stone-900 text-stone-300 transition-colors hover:border-orange-500 hover:bg-stone-800 hover:text-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-stone-950"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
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
              <li>
                <Link href="/contact" className="text-orange-400 hover:text-orange-300 transition-colors">
                  Support information &rarr;
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Platform</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-orange-400 transition-colors">
                  About Kena-Becha
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-orange-400 transition-colors">
                  Contact &amp; Support Status
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-orange-400 transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-orange-400 transition-colors">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Compact Newsletter Section (UI Only) */}
        <div className="mt-10 rounded-2xl border border-stone-800 bg-stone-900/70 p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1">
              <h4 className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                <Mail className="h-4 w-4 text-orange-500" aria-hidden="true" />
                Marketplace Updates Newsletter
              </h4>
              <p className="text-xs text-stone-400">
                Stay updated on new pre-owned deals and community tips. (UI preview only.)
              </p>
            </div>
            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="flex w-full flex-col gap-2 sm:flex-row lg:max-w-md"
              aria-label="Newsletter subscription form"
            >
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value);
                  if (newsletterStatus.message) setNewsletterStatus({ type: '', message: '' });
                }}
                placeholder="Enter your email address"
                className="flex-1 rounded-xl border border-stone-700 bg-stone-950 px-3.5 py-2.5 text-sm text-stone-100 placeholder:text-stone-500 focus:border-orange-500 focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-stone-900"
              >
                Subscribe
              </button>
            </form>
          </div>
          {newsletterStatus.message ? (
            <p
              role="status"
              className={`mt-3 text-xs font-medium ${
                newsletterStatus.type === 'error' ? 'text-red-400' : 'text-amber-300'
              }`}
            >
              {newsletterStatus.message}
            </p>
          ) : null}
        </div>

        <div className="mt-8 border-t border-stone-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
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
