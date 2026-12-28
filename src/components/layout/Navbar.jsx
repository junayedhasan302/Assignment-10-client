'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  Store,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';
import BrandLogo from '@/components/ui/BrandLogo';
import ThemeToggle from '@/components/ui/ThemeToggle';
import Avatar from '@/components/ui/Avatar';
import NotificationBell from '@/components/layout/NotificationBell';

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, isApprovedSeller, logout } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const dashboardHref = isAdmin
    ? '/dashboard/admin'
    : isApprovedSeller
      ? '/dashboard/seller'
      : '/dashboard/user';

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/listings?search=${encodeURIComponent(q)}` : '/listings');
    setMobileOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    setDropdownOpen(false);
    setMobileOpen(false);
    showToast('Logged out successfully.', 'success');
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-[#fffbf7]/95 backdrop-blur-md dark:border-stone-800 dark:bg-[#110f0e]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0">
          <BrandLogo />
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-stone-700 dark:text-stone-300">
          <Link href="/" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
            Home
          </Link>
          <Link href="/listings" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
            Browse Listings
          </Link>
          <Link href="/categories" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
            Categories
          </Link>
          <Link href="/about" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
            About
          </Link>
          <Link href="/contact" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
            Contact
          </Link>
        </nav>

        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xs items-center relative">
          <Search className="absolute left-3 h-4 w-4 text-stone-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search pre-owned items..."
            className="w-full rounded-full border border-stone-200 bg-white py-1.5 pl-9 pr-4 text-sm text-stone-900 placeholder:text-stone-400 focus:border-orange-500 focus:outline-none dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:placeholder:text-stone-500"
          />
        </form>

        <div className="hidden lg:flex items-center gap-2.5">
          <Link
            href="/assistant"
            className="inline-flex items-center gap-1.5 rounded-full border border-yellow-300 bg-yellow-50 px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-yellow-100 dark:border-yellow-700/60 dark:bg-yellow-950/40 dark:text-yellow-300 transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5 text-orange-600 dark:text-yellow-400" />
            AI Finder
          </Link>

          <ThemeToggle />
          <NotificationBell />

          {!isAuthenticated ? (
            <>
              <Link
                href="/login"
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-stone-800"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 transition-colors"
              >
                Register
              </Link>
            </>
          ) : (
            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                className="flex items-center gap-2 rounded-full border border-stone-200 bg-white py-1 pl-1.5 pr-3 text-sm font-medium text-stone-800 hover:border-orange-500 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
              >
                <Avatar src={user?.profileImage} name={user?.name} size={28} />
                <span className="max-w-[110px] truncate">{user?.name}</span>
                <ChevronDown className="h-4 w-4 text-stone-500" />
              </button>

              {dropdownOpen ? (
                <div
                  onMouseLeave={() => setDropdownOpen(false)}
                  className="absolute right-0 mt-2 w-56 rounded-2xl border border-stone-200 bg-white p-1.5 shadow-xl dark:border-stone-700 dark:bg-stone-900"
                >
                  <div className="px-3 py-2 border-b border-stone-100 dark:border-stone-800">
                    <p className="text-xs font-semibold text-stone-900 dark:text-stone-100 truncate">{user?.name}</p>
                    <p className="text-[11px] text-stone-500 dark:text-stone-400 capitalize">
                      {user?.role}
                      {user?.role === 'seller' && user?.sellerStatus ? ` (${user.sellerStatus})` : ''}
                    </p>
                  </div>
                  <Link
                    href={dashboardHref}
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-stone-700 hover:bg-stone-50 dark:text-stone-200 dark:hover:bg-stone-800"
                  >
                    <LayoutDashboard className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                    Dashboard
                  </Link>
                  {isApprovedSeller ? (
                    <Link
                      href="/dashboard/seller?tab=listings"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-stone-700 hover:bg-stone-50 dark:text-stone-200 dark:hover:bg-stone-800"
                    >
                      <Package className="h-4 w-4 text-stone-500" />
                      My Listings
                    </Link>
                  ) : null}
                  <Link
                    href="/dashboard/user?tab=orders"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-stone-700 hover:bg-stone-50 dark:text-stone-200 dark:hover:bg-stone-800"
                  >
                    <ShoppingBag className="h-4 w-4 text-stone-500" />
                    My Orders
                  </Link>
                  <Link
                    href={`${dashboardHref}?tab=profile`}
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-stone-700 hover:bg-stone-50 dark:text-stone-200 dark:hover:bg-stone-800"
                  >
                    <Settings className="h-4 w-4 text-stone-500" />
                    Profile Settings
                  </Link>
                  {user?.role === 'user' ? (
                    <Link
                      href="/become-seller"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-green-700 hover:bg-green-50 dark:text-green-400 dark:hover:bg-green-950/30"
                    >
                      <Store className="h-4 w-4" />
                      Become a Seller
                    </Link>
                  ) : null}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              ) : null}
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <NotificationBell />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-lg p-2 text-stone-700 hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-stone-800"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 py-4 space-y-3 dark:border-stone-800 dark:bg-stone-950">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pre-owned items..."
              className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2 pl-9 pr-4 text-sm dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
            />
          </form>
          <div className="grid grid-cols-2 gap-2 text-sm font-medium text-stone-800 dark:text-stone-200">
            <Link href="/" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-stone-100 dark:hover:bg-stone-800">
              Home
            </Link>
            <Link href="/listings" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-stone-100 dark:hover:bg-stone-800">
              Browse Listings
            </Link>
            <Link href="/categories" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-stone-100 dark:hover:bg-stone-800">
              Categories
            </Link>
            <Link href="/assistant" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-stone-100 dark:hover:bg-stone-800">
              AI Finder
            </Link>
            <Link href="/about" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-stone-100 dark:hover:bg-stone-800">
              About
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-stone-100 dark:hover:bg-stone-800">
              Contact
            </Link>
          </div>
          <div className="border-t border-stone-100 dark:border-stone-800 pt-3 flex flex-wrap gap-2">
            {!isAuthenticated ? (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center rounded-xl border border-stone-300 px-4 py-2 text-sm font-medium dark:border-stone-700"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center rounded-xl bg-orange-600 px-4 py-2 text-sm font-semibold text-white"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <Link
                  href={dashboardHref}
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center rounded-xl bg-orange-600 px-4 py-2 text-sm font-semibold text-white inline-flex items-center justify-center gap-1.5"
                >
                  <User className="h-4 w-4" />
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-xl border border-red-200 px-4 py-2 text-sm font-medium text-red-600 dark:border-red-900 dark:text-red-400"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
