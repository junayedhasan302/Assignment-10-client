'use client';

import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';
import ListingCard from '@/components/marketplace/ListingCard';
import { ListingCardSkeleton, Skeleton, SkeletonRegion } from '@/components/ui/Skeletons';
import { EmptyState, ErrorState } from '@/components/ui/States';

export default function CategoryDetailPage() {
  const { id } = useParams();
  const { user, isAuthenticated, refreshUser } = useAuth();
  const { showToast } = useToast();

  const [category, setCategory] = useState(null);
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [catRes, listRes] = await Promise.all([
        apiFetch(`/api/categories/${id}`, { auth: false }),
        apiFetch(`/api/listings?categoryId=${id}&limit=12`, { auth: false }),
      ]);
      setCategory(catRes.data?.category || null);
      setListings(listRes.data?.listings || []);
    } catch (err) {
      setError(err.message || 'Unable to load category.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    Promise.resolve().then(() => load());
  }, [load]);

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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <Link href="/categories" className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:text-stone-100">
        <ArrowLeft className="h-4 w-4" />
        All Categories
      </Link>

      {loading ? (
        <SkeletonRegion label="Loading category listings..." className="space-y-8">
          <div className="space-y-2">
            <Skeleton className="h-9 w-56 rounded-lg" />
            <Skeleton className="h-4 w-96 max-w-full rounded" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <ListingCardSkeleton key={i} />
            ))}
          </div>
        </SkeletonRegion>
      ) : error ? (
        <ErrorState message={error} onRetry={load} />
      ) : (
        <>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
              {category?.name || 'Category'}
            </h1>
            {category?.description ? (
              <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{category.description}</p>
            ) : null}
          </div>

          {listings.length === 0 ? (
            <EmptyState
              title="No listings in this category yet"
              description="Check back soon or browse all marketplace listings."
              action={
                <Link href="/listings" className="rounded-xl bg-orange-600 hover:bg-orange-700 px-5 py-2.5 text-sm font-semibold text-white">
                  Browse All Listings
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
        </>
      )}
    </div>
  );
}
