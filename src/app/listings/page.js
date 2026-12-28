'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Filter, Search, SlidersHorizontal } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { LISTING_CONDITIONS } from '@/lib/config';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';
import ListingCard from '@/components/marketplace/ListingCard';
import { ListingCardSkeleton } from '@/components/ui/Skeletons';
import { EmptyState, ErrorState } from '@/components/ui/States';

function BrowseListingsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, isAuthenticated, refreshUser } = useAuth();
  const { showToast } = useToast();

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [categoryId, setCategoryId] = useState(searchParams.get('categoryId') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [condition, setCondition] = useState(searchParams.get('condition') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [page, setPage] = useState(Number(searchParams.get('page')) || 1);

  const [categories, setCategories] = useState([]);
  const [listings, setListings] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    apiFetch('/api/categories', { auth: false })
      .then((res) => setCategories(res.data?.categories || []))
      .catch(() => {});
  }, []);

  const fetchListings = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set('search', search.trim());
      if (categoryId) params.set('categoryId', categoryId);
      if (minPrice) params.set('minPrice', minPrice);
      if (maxPrice) params.set('maxPrice', maxPrice);
      if (condition) params.set('condition', condition);
      if (location.trim()) params.set('location', location.trim());
      if (sort) params.set('sort', sort);
      params.set('page', String(page));
      params.set('limit', '8');

      const res = await apiFetch(`/api/listings?${params.toString()}`, { auth: false });
      setListings(res.data?.listings || []);
      setMeta(res.meta || { page: 1, totalPages: 1, total: 0 });
    } catch (err) {
      setError(err.message || 'Failed to load listings.');
    } finally {
      setLoading(false);
    }
  }, [search, categoryId, minPrice, maxPrice, condition, location, sort, page]);

  useEffect(() => {
    Promise.resolve().then(() => fetchListings());
  }, [fetchListings]);

  const handleReset = () => {
    setSearch('');
    setCategoryId('');
    setMinPrice('');
    setMaxPrice('');
    setCondition('');
    setLocation('');
    setSort('newest');
    setPage(1);
    router.replace('/listings');
  };

  const handleToggleWishlist = async (listingId) => {
    if (!isAuthenticated) {
      showToast('Please login to save items.', 'info');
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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100">Browse Listings</h1>
        <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
          Search, filter, and sort verified pre-owned products.
        </p>
      </div>

      {/* Filters Bar */}
      <div className="mb-8 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-stone-100">
          <SlidersHorizontal className="h-4 w-4 text-orange-600 dark:text-orange-400" />
          Search & Filters
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-stone-400 dark:text-stone-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Title or keyword..."
              className="w-full rounded-xl border border-stone-200 dark:border-stone-800 py-2 pl-9 pr-3 text-sm focus:border-orange-500 focus:outline-none"
            />
          </div>

          <select
            value={categoryId}
            onChange={(e) => {
              setCategoryId(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-stone-200 dark:border-stone-800 px-3 py-2 text-sm bg-white focus:border-orange-500 focus:outline-none"
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={condition}
            onChange={(e) => {
              setCondition(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-stone-200 dark:border-stone-800 px-3 py-2 text-sm bg-white focus:border-orange-500 focus:outline-none"
          >
            <option value="">Any Condition</option>
            {LISTING_CONDITIONS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              setPage(1);
            }}
            placeholder="Location (e.g. Dhaka)"
            className="rounded-xl border border-stone-200 dark:border-stone-800 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
          />

          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(e) => {
              setMinPrice(e.target.value);
              setPage(1);
            }}
            placeholder="Min Price"
            className="rounded-xl border border-stone-200 dark:border-stone-800 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
          />

          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(e) => {
              setMaxPrice(e.target.value);
              setPage(1);
            }}
            placeholder="Max Price"
            className="rounded-xl border border-stone-200 dark:border-stone-800 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
          />

          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
            className="rounded-xl border border-stone-200 dark:border-stone-800 px-3 py-2 text-sm bg-white focus:border-orange-500 focus:outline-none"
          >
            <option value="newest">Newest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="popular">Most Viewed</option>
          </select>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-300 px-4 py-2 text-sm font-medium text-stone-700 dark:text-stone-300 hover:bg-zinc-50"
          >
            <Filter className="h-4 w-4" />
            Reset Filters
          </button>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <ListingCardSkeleton key={i} />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={fetchListings} />
      ) : listings.length === 0 ? (
        <EmptyState
          title="No matching listings found"
          description="Try broadening your search keywords, price range, or location."
          action={
            <button
              type="button"
              onClick={handleReset}
              className="rounded-xl bg-orange-600 hover:bg-orange-700 px-5 py-2.5 text-sm font-semibold text-white"
            >
              Clear Filters
            </button>
          }
        />
      ) : (
        <>
          <p className="mb-4 text-xs font-medium text-stone-500 dark:text-stone-400">
            Showing {listings.length} of {meta.total} approved listing(s)
          </p>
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

          {meta.totalPages > 1 ? (
            <div className="mt-10 flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 px-4 py-2 text-sm font-medium disabled:opacity-40"
              >
                Previous
              </button>
              <span className="px-3 text-sm text-stone-700 dark:text-stone-300">
                Page {meta.page} of {meta.totalPages}
              </span>
              <button
                type="button"
                disabled={page >= meta.totalPages}
                onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
                className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 px-4 py-2 text-sm font-medium disabled:opacity-40"
              >
                Next
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

export default function BrowseListingsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <ListingCardSkeleton key={i} />
          ))}
        </div>
      }
    >
      <BrowseListingsContent />
    </Suspense>
  );
}
