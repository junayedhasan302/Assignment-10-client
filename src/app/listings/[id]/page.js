'use client';

import { useCallback, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  CreditCard,
  Eye,
  Heart,
  MapPin,
  ShieldCheck,
  Star,
  Store,
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { formatDate, formatPrice } from '@/lib/config';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';
import { ErrorState, EmptyState } from '@/components/ui/States';

export default function ListingDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user, isAuthenticated, refreshUser, updateWishlist } = useAuth();
  const { showToast } = useToast();

  const [data, setData] = useState(null);
  const [sellerProfile, setSellerProfile] = useState(null);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [checkingOut, setCheckingOut] = useState(false);
  const [togglingWishlist, setTogglingWishlist] = useState(false);

  const loadDetails = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [detailRes, reviewsRes] = await Promise.all([
        apiFetch(`/api/listings/${id}`),
        apiFetch(`/api/reviews/listing/${id}`, { auth: false }),
      ]);
      setData(detailRes.data);
      setReviews(reviewsRes.data?.reviews || []);
      setActiveImageIdx(0);

      const sId = detailRes.data?.listing?.sellerId;
      if (sId) {
        apiFetch(`/api/users/${sId}/public`, { auth: false })
          .then((r) => setSellerProfile(r.data?.seller || null))
          .catch(() => {});
      }
    } catch (err) {
      setError(err.message || 'Unable to load listing details.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    Promise.resolve().then(() => loadDetails());
  }, [loadDetails]);

  useEffect(() => {
    if (user?.address && !shippingAddress) {
      Promise.resolve().then(() => setShippingAddress(user.address));
    }
  }, [user, shippingAddress]);

  const handleWishlist = async () => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    if (togglingWishlist) return;
    setTogglingWishlist(true);
    try {
      const res = await apiFetch(`/api/users/wishlist/${id}`, { method: 'POST' });
      if (Array.isArray(res.data?.wishlist)) {
        updateWishlist(res.data.wishlist);
      } else {
        await refreshUser();
      }
      showToast(
        res.message || (res.data?.added ? 'Added to wishlist.' : 'Removed from wishlist.'),
        'success'
      );
    } catch (err) {
      showToast(err.message || 'Unable to update wishlist.', 'error');
    } finally {
      setTogglingWishlist(false);
    }
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    if (!shippingAddress.trim()) {
      showToast('Please enter a shipping address.', 'error');
      return;
    }

    setCheckingOut(true);
    try {
      const res = await apiFetch('/api/payments/create-checkout-session', {
        method: 'POST',
        body: {
          listingId: id,
          shippingAddress: shippingAddress.trim(),
        },
      });
      if (res.data?.checkoutUrl) {
        window.location.assign(res.data.checkoutUrl);
      } else {
        showToast('Checkout session created, but no redirect URL was returned.', 'error');
      }
    } catch (err) {
      showToast(err.message || 'Unable to initiate Stripe checkout.', 'error');
    } finally {
      setCheckingOut(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 animate-pulse space-y-6">
        <div className="h-8 w-40 rounded bg-zinc-200" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 aspect-[4/3] rounded-2xl bg-zinc-200" />
          <div className="lg:col-span-5 h-80 rounded-2xl bg-zinc-200" />
        </div>
      </div>
    );
  }

  if (error || !data?.listing) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12">
        <ErrorState message={error || 'Listing not found.'} onRetry={loadDetails} />
      </div>
    );
  }

  const { listing, seller, category } = data;
  const isWishlisted = (user?.wishlist || []).includes(listing._id);
  const isOwnListing = user?.id === listing.sellerId;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <Link href="/listings" className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:text-stone-100">
        <ArrowLeft className="h-4 w-4" />
        Back to Listings
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Image & Description */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 aspect-[4/3]">
            {listing.images?.[activeImageIdx] ? (
              <Image
                src={listing.images[activeImageIdx]}
                alt={listing.title}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-zinc-100 text-sm text-stone-500 dark:text-stone-400">
                No Image Provided
              </div>
            )}
          </div>

          {Array.isArray(listing.images) && listing.images.length > 1 ? (
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {listing.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border-2 ${
                    activeImageIdx === idx ? 'border-orange-500' : 'border-stone-200 dark:border-stone-800 opacity-70 hover:opacity-100'
                  }`}
                >
                  <Image src={img} alt={`${listing.title} ${idx + 1}`} fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          ) : null}

          <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-4">
            <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">Product Description</h2>
            <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300 whitespace-pre-line">
              {listing.description}
            </p>
          </div>
        </div>

        {/* Purchase & Seller Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                {category ? (
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                    {category.name}
                  </span>
                ) : null}
                <h1 className="mt-1 text-2xl font-bold text-stone-900 dark:text-stone-100">{listing.title}</h1>
              </div>
              <button
                type="button"
                onClick={handleWishlist}
                disabled={togglingWishlist}
                aria-pressed={isWishlisted}
                className={`rounded-full border p-2.5 transition-colors disabled:opacity-60 ${
                  isWishlisted
                    ? 'border-rose-200 bg-rose-50 text-rose-600'
                    : 'border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-400 hover:bg-zinc-50'
                }`}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">{formatPrice(listing.price)}</div>

            <div className="flex flex-wrap gap-3 text-xs text-stone-600 dark:text-stone-400">
              <span className="rounded-full bg-zinc-100 px-3 py-1 font-medium capitalize">
                Condition: {listing.condition}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-3 py-1">
                <MapPin className="h-3.5 w-3.5" />
                {listing.location}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-3 py-1">
                <Eye className="h-3.5 w-3.5" />
                {listing.views || 0} views
              </span>
            </div>

            {seller ? (
              <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-[#fffbf7] dark:bg-stone-950 p-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-600 hover:bg-orange-700 text-white">
                  <Store className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">{seller.businessName || seller.name}</p>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    Verified Community Seller
                    {sellerProfile
                      ? ` · ${sellerProfile.averageRating}/5 (${sellerProfile.reviewCount} review${sellerProfile.reviewCount === 1 ? '' : 's'}) · ${sellerProfile.approvedListingsCount} listing(s)`
                      : ''}
                  </p>
                </div>
              </div>
            ) : null}

            {isOwnListing ? (
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-800">
                This is your own listing. Manage it from your Seller Dashboard.
              </div>
            ) : (
              <form onSubmit={handleCheckout} className="space-y-3 pt-2 border-t border-stone-100 dark:border-stone-800">
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                  Shipping Address
                </label>
                <input
                  type="text"
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder="House, Road, Area, City"
                  className="w-full rounded-xl border border-stone-200 dark:border-stone-800 px-3.5 py-2.5 text-sm focus:border-orange-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={checkingOut}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-600 hover:bg-orange-700 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50"
                >
                  <CreditCard className="h-4 w-4" />
                  {checkingOut ? 'Redirecting to Stripe...' : 'Buy Now with Stripe'}
                </button>
                <p className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500 dark:text-stone-400">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
                  Price verified on server before payment confirmation
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">Buyer Reviews ({reviews.length})</h2>
        {reviews.length === 0 ? (
          <EmptyState
            title="No reviews yet"
            description="Reviews from buyers who received this item will appear here."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.map((rev) => (
              <div key={rev._id} className="rounded-xl border border-stone-200 dark:border-stone-800 bg-[#fffbf7] dark:bg-stone-950 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-stone-900 dark:text-stone-100">{rev.reviewerName}</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {rev.rating}/5
                  </span>
                </div>
                <p className="text-sm text-stone-700 dark:text-stone-300">{rev.comment || 'No comment provided.'}</p>
                <p className="text-[11px] text-stone-400 dark:text-stone-500">{formatDate(rev.createdAt)}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
