'use client';

import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { LISTING_CONDITIONS } from '@/lib/config';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';
import ListingCard from '@/components/marketplace/ListingCard';
import { BrowseListingsPageSkeleton, ListingGridSkeleton } from '@/components/ui/Skeletons';
import { EmptyState, ErrorState } from '@/components/ui/States';
import Select from '@/components/ui/Select';

const SEARCH_DEBOUNCE_MS = 400;

function BrowseListingsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, isAuthenticated, refreshUser } = useAuth();
  const { showToast } = useToast();

  const initialSearch = searchParams.get('search') || '';
  const initialLocation = searchParams.get('location') || '';

  const [searchInput, setSearchInput] = useState(initialSearch);
  const [appliedSearch, setAppliedSearch] = useState(initialSearch);
  const [locationInput, setLocationInput] = useState(initialLocation);
  const [appliedLocation, setAppliedLocation] = useState(initialLocation);

  const [categoryId, setCategoryId] = useState(searchParams.get('categoryId') || '');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [condition, setCondition] = useState(searchParams.get('condition') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [page, setPage] = useState(Number(searchParams.get('page')) || 1);

  const [categories, setCategories] = useState([]);
  const [listings, setListings] = useState([]);
  const [meta, setMeta] = useState({ page: 1, totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const debounceRef = useRef(null);
  const locationDebounceRef = useRef(null);
  const abortRef = useRef(null);
  const requestIdRef = useRef(0);
  const lastUrlRef = useRef('');

  // Keep local state in sync when external navigation (e.g. Navbar search) updates URL params
  useEffect(() => {
    const queryStr = searchParams.toString();
    if (queryStr === lastUrlRef.current) return;
    lastUrlRef.current = queryStr;

    const urlSearch = searchParams.get('search') || '';
    const urlLocation = searchParams.get('location') || '';

    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (locationDebounceRef.current) clearTimeout(locationDebounceRef.current);

    Promise.resolve().then(() => {
      setSearchInput(urlSearch);
      setAppliedSearch(urlSearch);
      setLocationInput(urlLocation);
      setAppliedLocation(urlLocation);
      setCategoryId(searchParams.get('categoryId') || '');
      setMinPrice(searchParams.get('minPrice') || '');
      setMaxPrice(searchParams.get('maxPrice') || '');
      setCondition(searchParams.get('condition') || '');
      setSort(searchParams.get('sort') || 'newest');
      setPage(Number(searchParams.get('page')) || 1);
    });
  }, [searchParams]);

  useEffect(() => {
    apiFetch('/api/categories', { auth: false })
      .then((res) => setCategories(res.data?.categories || []))
      .catch(() => {});
  }, []);

  // Debounce search query automatically as the user types
  useEffect(() => {
    if (searchInput === appliedSearch) return;
    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      setAppliedSearch(searchInput);
      setPage(1);
    }, SEARCH_DEBOUNCE_MS);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [searchInput, appliedSearch]);

  // Debounce location input so typing a city doesn't fire excessive API calls
  useEffect(() => {
    if (locationInput === appliedLocation) return;
    if (locationDebounceRef.current) clearTimeout(locationDebounceRef.current);

    locationDebounceRef.current = setTimeout(() => {
      setAppliedLocation(locationInput);
      setPage(1);
    }, SEARCH_DEBOUNCE_MS);

    return () => {
      if (locationDebounceRef.current) clearTimeout(locationDebounceRef.current);
    };
  }, [locationInput, appliedLocation]);

  // Cleanup any in-flight request or timers on unmount
  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      if (locationDebounceRef.current) clearTimeout(locationDebounceRef.current);
      if (abortRef.current) abortRef.current.abort();
    };
  }, []);

  const buildQueryParams = useCallback(
    (overrides = {}) => {
      const nextSearch = overrides.search !== undefined ? overrides.search : appliedSearch;
      const nextLocation = overrides.location !== undefined ? overrides.location : appliedLocation;
      const nextCategory = overrides.categoryId !== undefined ? overrides.categoryId : categoryId;
      const nextMinPrice = overrides.minPrice !== undefined ? overrides.minPrice : minPrice;
      const nextMaxPrice = overrides.maxPrice !== undefined ? overrides.maxPrice : maxPrice;
      const nextCondition = overrides.condition !== undefined ? overrides.condition : condition;
      const nextSort = overrides.sort !== undefined ? overrides.sort : sort;
      const nextPage = overrides.page !== undefined ? overrides.page : page;

      const params = new URLSearchParams();
      if (nextSearch.trim()) params.set('search', nextSearch.trim());
      if (nextCategory) params.set('categoryId', nextCategory);
      if (nextMinPrice) params.set('minPrice', nextMinPrice);
      if (nextMaxPrice) params.set('maxPrice', nextMaxPrice);
      if (nextCondition) params.set('condition', nextCondition);
      if (nextLocation.trim()) params.set('location', nextLocation.trim());
      if (nextSort) params.set('sort', nextSort);
      if (nextPage > 1) params.set('page', String(nextPage));

      return params;
    },
    [appliedSearch, appliedLocation, categoryId, minPrice, maxPrice, condition, sort, page]
  );

  const fetchListings = useCallback(
    async (overrides = {}) => {
      const reqId = ++requestIdRef.current;

      if (abortRef.current) {
        abortRef.current.abort();
      }
      const controller = new AbortController();
      abortRef.current = controller;

      setLoading(true);
      setError('');

      try {
        const apiParams = buildQueryParams(overrides);
        const nextPage = overrides.page !== undefined ? overrides.page : page;
        apiParams.set('page', String(nextPage));
        apiParams.set('limit', '8');

        const res = await apiFetch(`/api/listings?${apiParams.toString()}`, {
          auth: false,
          signal: controller.signal,
        });

        // Ignore stale responses from superseded requests
        if (reqId !== requestIdRef.current) return;

        setListings(res.data?.listings || []);
        setMeta(res.meta || { page: 1, totalPages: 1, total: 0 });
      } catch (err) {
        if (err?.name === 'AbortError' || controller.signal.aborted) return;
        if (reqId !== requestIdRef.current) return;
        setError(err.message || 'Failed to load listings.');
      } finally {
        if (reqId === requestIdRef.current) {
          setLoading(false);
        }
      }
    },
    [buildQueryParams, page]
  );

  // Fetch listings and sync URL whenever applied filters/search/sort/page change
  useEffect(() => {
    const urlParams = buildQueryParams();
    const queryStr = urlParams.toString();
    if (queryStr !== lastUrlRef.current) {
      lastUrlRef.current = queryStr;
      router.replace(queryStr ? `/listings?${queryStr}` : '/listings', { scroll: false });
    }
    Promise.resolve().then(() => fetchListings());
  }, [appliedSearch, appliedLocation, categoryId, minPrice, maxPrice, condition, sort, page, buildQueryParams, fetchListings, router]);

  const handleImmediateSearch = (e) => {
    if (e) e.preventDefault();
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (locationDebounceRef.current) clearTimeout(locationDebounceRef.current);

    const sameState =
      searchInput === appliedSearch && locationInput === appliedLocation && page === 1;

    setAppliedSearch(searchInput);
    setAppliedLocation(locationInput);
    setPage(1);

    // If applied values didn't change, trigger an explicit refresh now
    if (sameState) {
      fetchListings({ search: searchInput, location: locationInput, page: 1 });
    }
  };

  const handleClearSearch = () => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    setSearchInput('');
    if (appliedSearch !== '' || page !== 1) {
      setAppliedSearch('');
      setPage(1);
    }
  };

  const handleReset = () => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (locationDebounceRef.current) clearTimeout(locationDebounceRef.current);
    setSearchInput('');
    setAppliedSearch('');
    setLocationInput('');
    setAppliedLocation('');
    setCategoryId('');
    setMinPrice('');
    setMaxPrice('');
    setCondition('');
    setSort('newest');
    setPage(1);
    lastUrlRef.current = '';
    router.replace('/listings', { scroll: false });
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

      {/* Search & Filters Bar */}
      <div className="mb-8 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-stone-900 dark:text-stone-100">
            <SlidersHorizontal className="h-4 w-4 text-orange-600 dark:text-orange-400" />
            Search &amp; Filters
          </div>
          {searchInput.trim() && searchInput !== appliedSearch ? (
            <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
              Searching automatically...
            </span>
          ) : null}
        </div>

        <form onSubmit={handleImmediateSearch} className="flex flex-col sm:flex-row gap-2.5" role="search">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-stone-500" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search by title or keyword..."
              aria-label="Search listings"
              className="w-full rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 py-2.5 pl-9 pr-9 text-sm text-stone-900 dark:text-stone-100 focus:border-orange-500 focus:outline-none"
            />
            {searchInput ? (
              <button
                type="button"
                onClick={handleClearSearch}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:text-stone-500 dark:hover:bg-stone-800 dark:hover:text-stone-200"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 transition-colors shrink-0"
          >
            <Search className="h-4 w-4" />
            Search
          </button>
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Select
            ariaLabel="Filter by category"
            value={categoryId}
            onChange={(val) => {
              setCategoryId(val);
              setPage(1);
            }}
            options={[
              { value: '', label: 'All Categories' },
              ...categories.map((c) => ({ value: c._id, label: c.name })),
            ]}
          />

          <Select
            ariaLabel="Filter by condition"
            value={condition}
            onChange={(val) => {
              setCondition(val);
              setPage(1);
            }}
            options={[
              { value: '', label: 'Any Condition' },
              ...LISTING_CONDITIONS,
            ]}
          />

          <input
            type="text"
            value={locationInput}
            onChange={(e) => setLocationInput(e.target.value)}
            placeholder="Location (e.g. Dhaka)"
            className="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 px-3 py-2 text-sm text-stone-900 dark:text-stone-100 focus:border-orange-500 focus:outline-none"
          />

          <Select
            ariaLabel="Sort listings"
            value={sort}
            onChange={(val) => {
              setSort(val);
              setPage(1);
            }}
            options={[
              { value: 'newest', label: 'Newest First' },
              { value: 'price_asc', label: 'Price: Low to High' },
              { value: 'price_desc', label: 'Price: High to Low' },
              { value: 'popular', label: 'Most Viewed' },
            ]}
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
            className="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 px-3 py-2 text-sm text-stone-900 dark:text-stone-100 focus:border-orange-500 focus:outline-none"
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
            className="rounded-xl border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 px-3 py-2 text-sm text-stone-900 dark:text-stone-100 focus:border-orange-500 focus:outline-none"
          />

          <button
            type="button"
            onClick={handleReset}
            className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-300 dark:border-stone-700 px-4 py-2 text-sm font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800"
          >
            <Filter className="h-4 w-4" />
            Reset Filters
          </button>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <ListingGridSkeleton count={8} />
      ) : error ? (
        <ErrorState message={error} onRetry={() => fetchListings()} />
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
            {appliedSearch.trim() ? ` for "${appliedSearch.trim()}"` : ''}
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
    <Suspense fallback={<BrowseListingsPageSkeleton />}>
      <BrowseListingsContent />
    </Suspense>
  );
}
