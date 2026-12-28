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
import { APP_CONFIG } from '@/lib/config';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';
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
    <header className="sticky top-0 z-40 border-b border-[#e5e0d8] bg-[#faf8f5]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0f3d3e] text-white font-bold text-sm tracking-tight">
            KB
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-lg font-bold tracking-tight text-zinc-900">{APP_CONFIG.name}</span>
            <span className="text-[10px] font-medium text-zinc-500">{APP_CONFIG.bengaliName}</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-zinc-700">
          <Link href="/" className="hover:text-[#0f3d3e] transition-colors">
            Home
          </Link>
          <Link href="/listings" className="hover:text-[#0f3d3e] transition-colors">
            Browse Listings
          </Link>
          <Link href="/categories" className="hover:text-[#0f3d3e] transition-colors">
            Categories
          </Link>
          <Link href="/about" className="hover:text-[#0f3d3e] transition-colors">
            About
          </Link>
          <Link href="/contact" className="hover:text-[#0f3d3e] transition-colors">
            Contact
          </Link>
        </nav>

        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xs items-center relative">
          <Search className="absolute left-3 h-4 w-4 text-zinc-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search pre-owned items..."
            className="w-full rounded-full border border-[#e5e0d8] bg-white py-1.5 pl-9 pr-4 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-[#0f3d3e] focus:outline-none"
          />
        </form>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/assistant"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#e5e0d8] bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:border-[#0f3d3e] hover:text-[#0f3d3e] transition-colors"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-600" />
            AI Finder
          </Link>

          <NotificationBell />

          {!isAuthenticated ? (
            <>
              <Link
                href="/login"
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-[#0f3d3e] px-4 py-2 text-sm font-medium text-white hover:bg-[#0a2c2d] transition-colors"
              >
                Register
              </Link>
            </>
          ) : (
            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
                className="flex items-center gap-2 rounded-full border border-[#e5e0d8] bg-white py-1 pl-2 pr-3 text-sm font-medium text-zinc-800 hover:border-[#0f3d3e]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0f3d3e] text-xs font-semibold text-white">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </span>
                <span className="max-w-[110px] truncate">{user?.name}</span>
                <ChevronDown className="h-4 w-4 text-zinc-500" />
              </button>

              {dropdownOpen ? (
                <div
                  onMouseLeave={() => setDropdownOpen(false)}
                  className="absolute right-0 mt-2 w-56 rounded-2xl border border-[#e5e0d8] bg-white p-1.5 shadow-xl"
                >
                  <div className="px-3 py-2 border-b border-zinc-100">
                    <p className="text-xs font-semibold text-zinc-900 truncate">{user?.name}</p>
                    <p className="text-[11px] text-zinc-500 capitalize">
                      {user?.role}
                      {user?.role === 'seller' && user?.sellerStatus ? ` (${user.sellerStatus})` : ''}
                    </p>
                  </div>
                  <Link
                    href={dashboardHref}
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50"
                  >
                    <LayoutDashboard className="h-4 w-4 text-zinc-500" />
                    Dashboard
                  </Link>
                  {isApprovedSeller ? (
                    <Link
                      href="/dashboard/seller?tab=listings"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50"
                    >
                      <Package className="h-4 w-4 text-zinc-500" />
                      My Listings
                    </Link>
                  ) : null}
                  <Link
                    href="/dashboard/user?tab=orders"
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50"
                  >
                    <ShoppingBag className="h-4 w-4 text-zinc-500" />
                    My Orders
                  </Link>
                  <Link
                    href={`${dashboardHref}?tab=profile`}
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50"
                  >
                    <Settings className="h-4 w-4 text-zinc-500" />
                    Profile Settings
                  </Link>
                  {user?.role === 'user' ? (
                    <Link
                      href="/become-seller"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-amber-700 hover:bg-amber-50"
                    >
                      <Store className="h-4 w-4" />
                      Become a Seller
                    </Link>
                  ) : null}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-rose-600 hover:bg-rose-50"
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
          <NotificationBell />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-lg p-2 text-zinc-700 hover:bg-zinc-100"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="lg:hidden border-t border-[#e5e0d8] bg-white px-4 py-4 space-y-3">
          <form onSubmit={handleSearch} className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search pre-owned items..."
              className="w-full rounded-xl border border-[#e5e0d8] bg-[#faf8f5] py-2 pl-9 pr-4 text-sm"
            />
          </form>
          <div className="grid grid-cols-2 gap-2 text-sm font-medium">
            <Link href="/" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-zinc-50">
              Home
            </Link>
            <Link href="/listings" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-zinc-50">
              Browse Listings
            </Link>
            <Link href="/categories" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-zinc-50">
              Categories
            </Link>
            <Link href="/assistant" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-zinc-50">
              AI Finder
            </Link>
            <Link href="/about" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-zinc-50">
              About
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-zinc-50">
              Contact
            </Link>
          </div>
          <div className="border-t border-zinc-100 pt-3 flex flex-wrap gap-2">
            {!isAuthenticated ? (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center rounded-lg bg-[#0f3d3e] px-4 py-2 text-sm font-medium text-white"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <Link
                  href={dashboardHref}
                  onClick={() => setMobileOpen(false)}
                  className="flex-1 text-center rounded-lg bg-[#0f3d3e] px-4 py-2 text-sm font-medium text-white inline-flex items-center justify-center gap-1.5"
                >
                  <User className="h-4 w-4" />
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg border border-rose-200 px-4 py-2 text-sm font-medium text-rose-600"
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
