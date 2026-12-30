'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircle2,
  CreditCard,
  Heart,
  Package,
  ShoppingBag,
  Star,
  Store,
  User,
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { formatCurrencyCode, formatCurrencyTotals, formatDate, formatOrderPrice, formatPrice } from '@/lib/config';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import { UserDashboardSkeleton } from '@/components/ui/Skeletons';
import { EmptyState, ErrorState } from '@/components/ui/States';
import ProfileImageUploader from '@/components/ui/ProfileImageUploader';
import OrderTimeline from '@/components/ui/OrderTimeline';

function BuyerDashboardContent() {
  const searchParams = useSearchParams();
  const { user, refreshUser } = useAuth();
  const { showToast } = useToast();

  const [tab, setTab] = useState(searchParams.get('tab') || 'overview');
  const [analytics, setAnalytics] = useState(null);
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [profileForm, setProfileForm] = useState({ name: '', phone: '', address: '', profileImage: '' });
  const [savingProfile, setSavingProfile] = useState(false);

  const [reviewTarget, setReviewTarget] = useState(null);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [reviewError, setReviewError] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);
  const [cancelTarget, setCancelTarget] = useState(null);
  const [orderDetails, setOrderDetails] = useState(null);
  const [orderImgError, setOrderImgError] = useState(false);

  const openOrderDetails = async (orderId) => {
    try {
      const res = await apiFetch(`/api/orders/${orderId}`);
      setOrderImgError(false);
      setOrderDetails(res.data);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [anRes, ordRes, wishRes, revRes] = await Promise.all([
        apiFetch('/api/analytics/user'),
        apiFetch('/api/orders/my'),
        apiFetch('/api/users/wishlist'),
        apiFetch('/api/reviews/my'),
      ]);
      setAnalytics(anRes.data);
      setOrders(ordRes.data?.orders || []);
      setWishlist(wishRes.data?.listings || []);
      setReviews(revRes.data?.reviews || []);
    } catch (err) {
      setError(err.message || 'Failed to load buyer dashboard.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    Promise.resolve().then(() => loadData());
  }, [loadData]);

  useEffect(() => {
    if (user) {
      Promise.resolve().then(() =>
        setProfileForm({
          name: user.name || '',
          phone: user.phone || '',
          address: user.address || '',
          profileImage: user.profileImage || '',
        })
      );
    }
  }, [user]);

  const handleMarkDelivered = async (orderId) => {
    try {
      await apiFetch(`/api/orders/${orderId}/deliver`, { method: 'PATCH' });
      showToast('Order marked as delivered.', 'success');
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handlePayOrder = async (orderId) => {
    try {
      const res = await apiFetch('/api/payments/create-checkout-session', {
        method: 'POST',
        body: { orderId },
      });
      if (res.data?.checkoutUrl) {
        window.location.assign(res.data.checkoutUrl);
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleCancelOrder = async () => {
    if (!cancelTarget) return;
    try {
      await apiFetch(`/api/orders/${cancelTarget}/cancel`, { method: 'PATCH' });
      showToast('Order cancelled.', 'success');
      setCancelTarget(null);
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const openReviewModal = (order) => {
    setReviewError('');
    setReviewForm({ rating: 5, comment: '' });
    setReviewTarget(order);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!reviewTarget || submittingReview) return;

    const numericRating = Number(reviewForm.rating);
    const trimmedComment = reviewForm.comment.trim();
    if (!Number.isInteger(numericRating) || numericRating < 1 || numericRating > 5) {
      setReviewError('Please select a star rating between 1 and 5.');
      return;
    }
    if (!trimmedComment) {
      setReviewError('Please write a short review comment before submitting.');
      return;
    }
    if (trimmedComment.length > 1000) {
      setReviewError('Review comment must be 1000 characters or fewer.');
      return;
    }

    setReviewError('');
    setSubmittingReview(true);
    try {
      await apiFetch('/api/reviews', {
        method: 'POST',
        body: {
          orderId: reviewTarget._id,
          listingId: reviewTarget.listingId,
          rating: numericRating,
          comment: trimmedComment,
        },
      });
      showToast('Review submitted!', 'success');
      setReviewTarget(null);
      setReviewForm({ rating: 5, comment: '' });
      setReviewError('');
      await loadData();
    } catch (err) {
      const msg = err.message || 'Unable to submit review.';
      setReviewError(msg);
      showToast(msg, 'error');
    } finally {
      setSubmittingReview(false);
    }
  };

  const reviewedOrderMap = new Map(
    reviews.map((r) => [String(r.orderId), r])
  );

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await apiFetch('/api/users/profile', { method: 'PATCH', body: profileForm });
      await refreshUser();
      showToast('Profile updated.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: ShoppingBag },
    { id: 'orders', label: 'My Orders', icon: Package },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'reviews', label: 'My Reviews', icon: Star },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-100">Buyer Dashboard</h1>
          <p className="text-sm text-stone-600 dark:text-stone-400">Manage your orders, wishlist, reviews, and profile.</p>
        </div>
        {user?.role === 'user' ? (
          <Link
            href="/become-seller"
            className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-amber-500"
          >
            <Store className="h-4 w-4" />
            Become a Seller
          </Link>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-2 border-b border-stone-200 dark:border-stone-800 pb-3">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                tab === t.id
                  ? 'border-orange-600 bg-orange-600 text-white'
                  : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800'
              }`}
            >
              <Icon className="h-4 w-4" />
              {t.label}
            </button>
          );
        })}
      </div>

      {loading ? (
        <UserDashboardSkeleton />
      ) : error ? (
        <ErrorState message={error} onRetry={loadData} />
      ) : (
        <>
          {tab === 'overview' && analytics ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
                  <p className="text-xs font-medium text-stone-500 dark:text-stone-400">Total Orders</p>
                  <p className="mt-2 text-2xl font-bold text-stone-900 dark:text-stone-100">{analytics.totalOrders}</p>
                </div>
                <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
                  <p className="text-xs font-medium text-stone-500 dark:text-stone-400">Total Spent</p>
                  {(() => {
                    const spentLabels = formatCurrencyTotals(analytics.totalSpentByCurrency);
                    if (spentLabels.length === 0) {
                      return <p className="mt-2 text-2xl font-bold text-stone-500 dark:text-stone-400">No paid orders</p>;
                    }
                    return (
                      <div className="mt-2 space-y-1">
                        {spentLabels.map((label) => (
                          <p key={label} className="text-xl font-bold text-orange-600 dark:text-orange-400">{label}</p>
                        ))}
                      </div>
                    );
                  })()}
                </div>
                <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
                  <p className="text-xs font-medium text-stone-500 dark:text-stone-400">Wishlist Items</p>
                  <p className="mt-2 text-2xl font-bold text-stone-900 dark:text-stone-100">{analytics.wishlistCount}</p>
                </div>
              </div>

              <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-4">
                <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100">Recent Orders</h2>
                {analytics.recentOrders?.length === 0 ? (
                  <EmptyState title="No orders yet" description="Browse approved listings to place your first order." />
                ) : (
                  <div className="space-y-2.5">
                    {analytics.recentOrders.map((o) => (
                      <div key={o._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-100 dark:border-stone-800 bg-[#fffbf7] dark:bg-stone-950 p-3.5 text-sm">
                        <div>
                          <p className="font-semibold text-stone-900 dark:text-stone-100">{o.listingTitle}</p>
                          <p className="text-xs text-stone-500 dark:text-stone-400">{formatDate(o.createdAt)}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-orange-600 dark:text-orange-400">{formatOrderPrice(o.amount, o.currency)}</span>
                          <span className="rounded-full bg-white dark:bg-stone-900 px-2.5 py-0.5 text-xs font-medium capitalize border border-stone-200 dark:border-stone-700">
                            {o.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-4">
                <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100">Recent Reviews</h2>
                {!analytics.recentReviews || analytics.recentReviews.length === 0 ? (
                  <p className="text-xs text-stone-500 dark:text-stone-400">No reviews submitted yet.</p>
                ) : (
                  <div className="space-y-2.5">
                    {analytics.recentReviews.map((r) => (
                      <div key={r._id} className="flex items-center justify-between gap-3 rounded-xl border border-stone-100 dark:border-stone-800 bg-[#fffbf7] dark:bg-stone-950 p-3.5 text-sm">
                        <p className="text-stone-700 dark:text-stone-300 line-clamp-1">{r.comment || 'No comment provided.'}</p>
                        <span className="text-xs font-semibold text-amber-600 shrink-0">{r.rating}/5</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : null}

          {tab === 'orders' ? (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <EmptyState title="No orders found" description="Your placed orders will appear here." />
              ) : (
                orders.map((order) => (
                  <div key={order._id} className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <h3 className="font-semibold text-stone-900 dark:text-stone-100">{order.listingTitle}</h3>
                        <p className="text-xs text-stone-500 dark:text-stone-400">
                          Order ID: {order._id} &middot; {formatDate(order.createdAt)}
                        </p>
                        <p className="text-xs text-stone-600 dark:text-stone-400">Shipping: {order.shippingAddress}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-base font-bold text-orange-600 dark:text-orange-400 mr-2">
                          {formatOrderPrice(order.amount, order.currency)}
                        </span>
                        <button
                          type="button"
                          onClick={() => openOrderDetails(order._id)}
                          className="rounded-lg border border-stone-200 dark:border-stone-700 px-3 py-1.5 text-xs font-semibold text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800"
                        >
                          Details
                        </button>
                        {order.paymentStatus === 'unpaid' && order.status === 'pending' ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handlePayOrder(order._id)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 px-3 py-1.5 text-xs font-semibold text-white"
                            >
                              <CreditCard className="h-3.5 w-3.5" />
                              Pay Now
                            </button>
                            <button
                              type="button"
                              onClick={() => setCancelTarget(order._id)}
                              className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600 dark:border-rose-900/60 dark:text-rose-400"
                            >
                              Cancel
                            </button>
                          </>
                        ) : null}
                        {order.status === 'shipped' ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleMarkDelivered(order._id)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              Mark Delivered
                            </button>
                            <span className="text-[11px] text-stone-500 dark:text-stone-400">
                              Deliver to review
                            </span>
                          </>
                        ) : null}
                        {order.status === 'delivered' ? (() => {
                          const existingReview = reviewedOrderMap.get(String(order._id));
                          const isReviewed = Boolean(order.hasReview || existingReview);
                          const ratingVal = order.reviewRating ?? existingReview?.rating;
                          if (isReviewed) {
                            return (
                              <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Reviewed{ratingVal ? ` · ${ratingVal}/5` : ''}
                              </span>
                            );
                          }
                          return (
                            <button
                              type="button"
                              onClick={() => openReviewModal(order)}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
                            >
                              <Star className="h-3.5 w-3.5" />
                              Leave Review
                            </button>
                          );
                        })() : null}
                      </div>
                    </div>

                    <OrderTimeline
                      status={order.status}
                      paymentStatus={order.paymentStatus}
                      compact
                    />
                  </div>
                ))
              )}
            </div>
          ) : null}

          {tab === 'wishlist' ? (
            wishlist.length === 0 ? (
              <EmptyState title="Wishlist is empty" description="Save listings you like while browsing." />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {wishlist.map((item) => (
                  <div key={item._id} className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 flex justify-between items-center gap-3">
                    <div>
                      <Link href={`/listings/${item._id}`} className="font-semibold text-sm text-stone-900 dark:text-stone-100 hover:text-orange-600 dark:text-orange-400">
                        {item.title}
                      </Link>
                      <p className="text-xs font-bold text-orange-600 dark:text-orange-400 mt-1">{formatPrice(item.price)}</p>
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        await apiFetch(`/api/users/wishlist/${item._id}`, { method: 'POST' });
                        await refreshUser();
                        loadData();
                      }}
                      className="text-xs font-semibold text-rose-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )
          ) : null}

          {tab === 'reviews' ? (
            reviews.length === 0 ? (
              <EmptyState title="No reviews submitted" description="You can review orders once they are delivered." />
            ) : (
              <div className="space-y-3">
                {reviews.map((rev) => (
                  <div key={rev._id} className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-amber-600">Rating: {rev.rating}/5</span>
                      <span className="text-xs text-stone-400 dark:text-stone-500">{formatDate(rev.createdAt)}</span>
                    </div>
                    <p className="text-sm text-stone-700 dark:text-stone-300">{rev.comment || 'No comment.'}</p>
                  </div>
                ))}
              </div>
            )
          ) : null}

          {tab === 'profile' ? (
            <form onSubmit={handleSaveProfile} className="max-w-xl rounded-2xl border border-stone-200 bg-white p-6 space-y-5 dark:border-stone-800 dark:bg-stone-900">
              <h2 className="font-heading text-lg font-bold text-stone-900 dark:text-stone-100">Profile Settings</h2>
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-2">
                  Profile Photo
                </label>
                <ProfileImageUploader
                  currentImage={user?.profileImage || ''}
                  userName={user?.name || 'Buyer'}
                  onUploaded={async (url) => {
                    setProfileForm((p) => ({ ...p, profileImage: url }));
                    await refreshUser(true);
                    showToast('Profile photo updated.', 'success');
                  }}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full rounded-xl border border-stone-200 bg-white dark:bg-stone-900 px-3.5 py-2.5 text-sm dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">Phone</label>
                <input
                  type="text"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                  className="w-full rounded-xl border border-stone-200 bg-white dark:bg-stone-900 px-3.5 py-2.5 text-sm dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">Shipping Address</label>
                <input
                  type="text"
                  value={profileForm.address}
                  onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                  className="w-full rounded-xl border border-stone-200 bg-white dark:bg-stone-900 px-3.5 py-2.5 text-sm dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                />
              </div>
              <button
                type="submit"
                disabled={savingProfile}
                className="rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50"
              >
                {savingProfile ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          ) : null}
        </>
      )}

      {/* Review Modal */}
      {reviewTarget ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
        >
          <form
            onSubmit={handleSubmitReview}
            className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-6 space-y-4 shadow-xl dark:border-stone-800 dark:bg-stone-900"
          >
            <div>
              <h3 id="review-modal-title" className="text-lg font-bold text-stone-900 dark:text-stone-100">
                Review Order
              </h3>
              <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                {reviewTarget.listingTitle}
              </p>
            </div>

            {reviewError ? (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
              >
                {reviewError}
              </div>
            ) : null}

            <div>
              <label className="block text-xs font-semibold mb-2 text-stone-700 dark:text-stone-300">
                Rating (1–5)
              </label>
              <div className="flex items-center gap-1.5" role="group" aria-label="Select star rating">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = star <= reviewForm.rating;
                  return (
                    <button
                      key={star}
                      type="button"
                      disabled={submittingReview}
                      onClick={() => {
                        setReviewForm((prev) => ({ ...prev, rating: star }));
                        if (reviewError) setReviewError('');
                      }}
                      aria-label={`Rate ${star} out of 5 stars`}
                      aria-pressed={reviewForm.rating === star}
                      className={`rounded-lg p-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 disabled:opacity-50 ${
                        active
                          ? 'text-amber-500 hover:bg-amber-50 dark:text-amber-400 dark:hover:bg-amber-950/40'
                          : 'text-stone-300 hover:bg-stone-100 dark:text-stone-600 dark:hover:bg-stone-800'
                      }`}
                    >
                      <Star className={`h-6 w-6 ${active ? 'fill-current' : ''}`} />
                    </button>
                  );
                })}
                <span className="ml-2 text-xs font-semibold text-stone-600 dark:text-stone-400">
                  {reviewForm.rating} / 5
                </span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="review-comment" className="block text-xs font-semibold text-stone-700 dark:text-stone-300">
                  Comment <span className="text-red-500">*</span>
                </label>
                <span className="text-[11px] text-stone-400 dark:text-stone-500">
                  {reviewForm.comment.length}/1000
                </span>
              </div>
              <textarea
                id="review-comment"
                rows={4}
                required
                maxLength={1000}
                disabled={submittingReview}
                placeholder="Share your honest experience with this item and seller..."
                value={reviewForm.comment}
                onChange={(e) => {
                  setReviewForm((prev) => ({ ...prev, comment: e.target.value }));
                  if (reviewError) setReviewError('');
                }}
                className="w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-orange-500 focus:outline-none disabled:opacity-60 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100 dark:placeholder:text-stone-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                disabled={submittingReview}
                onClick={() => {
                  setReviewTarget(null);
                  setReviewError('');
                }}
                className="rounded-xl border border-stone-300 px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 disabled:opacity-50 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-800"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submittingReview || !reviewForm.comment.trim()}
                className="rounded-xl bg-orange-600 hover:bg-orange-700 px-4 py-2 text-xs font-semibold text-white disabled:opacity-50 transition-colors"
              >
                {submittingReview ? 'Submitting...' : 'Submit Review'}
              </button>
            </div>
          </form>
        </div>
      ) : null}

      <ConfirmDialog
        open={Boolean(cancelTarget)}
        title="Cancel Order"
        description="Are you sure you want to cancel this unpaid order?"
        confirmLabel="Cancel Order"
        destructive
        onConfirm={handleCancelOrder}
        onCancel={() => setCancelTarget(null)}
      />

      {orderDetails?.order ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-4 shadow-xl">
            <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">Order Details</h3>
            <div className="flex items-center gap-3 pb-3 border-b border-stone-200 dark:border-stone-800">
              {orderDetails.order.listingImage && !orderImgError ? (
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900">
                  <Image
                    src={orderDetails.order.listingImage}
                    alt={orderDetails.order.listingTitle || 'Product image'}
                    fill
                    sizes="56px"
                    onError={() => setOrderImgError(true)}
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-stone-200 dark:border-stone-700 bg-stone-100 dark:bg-stone-800 text-stone-400">
                  <Package className="h-5 w-5" />
                </div>
              )}
              <div className="min-w-0">
                <p className="text-sm font-semibold text-stone-900 dark:text-stone-100 truncate">
                  {orderDetails.order.listingTitle}
                </p>
                <p className="text-xs font-bold text-orange-600 dark:text-orange-400">
                  {formatOrderPrice(
                    orderDetails.order.amount,
                    orderDetails.payment?.currency ||
                      orderDetails.payment?.gatewayResponse?.currency ||
                      orderDetails.order.currency
                  )}
                </p>
              </div>
            </div>
            <OrderTimeline
              status={orderDetails.order.status}
              paymentStatus={orderDetails.order.paymentStatus}
            />
            <div className="space-y-2 text-xs text-stone-700 dark:text-stone-300">
              <p><span className="font-semibold">Item:</span> {orderDetails.order.listingTitle}</p>
              <p><span className="font-semibold">Order ID:</span> <span className="font-mono">{orderDetails.order._id}</span></p>
              <p><span className="font-semibold">Amount:</span> {formatOrderPrice(orderDetails.order.amount, orderDetails.payment?.currency || orderDetails.payment?.gatewayResponse?.currency || orderDetails.order.currency)}</p>
              <p><span className="font-semibold">Order Status:</span> <span className="capitalize">{orderDetails.order.status}</span></p>
              <p><span className="font-semibold">Payment Status:</span> <span className="capitalize">{orderDetails.order.paymentStatus}</span></p>
              <p><span className="font-semibold">Shipping Address:</span> {orderDetails.order.shippingAddress}</p>
              <p><span className="font-semibold">Placed On:</span> {formatDate(orderDetails.order.createdAt)}</p>
              {orderDetails.payment ? (
                <div className="mt-3 rounded-xl bg-[#fffbf7] dark:bg-stone-950 border border-stone-200 dark:border-stone-800 p-3 space-y-1">
                  <p className="font-semibold text-stone-900 dark:text-stone-100">Payment Record</p>
                  <p>Transaction: <span className="font-mono">{orderDetails.payment.transactionId}</span></p>
                  <p>Currency: <span className="font-mono">{formatCurrencyCode(orderDetails.payment.currency || orderDetails.payment.gatewayResponse?.currency || orderDetails.order.currency)}</span></p>
                  <p>Method: <span className="capitalize">{orderDetails.payment.method}</span></p>
                </div>
              ) : null}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setOrderDetails(null)}
                className="rounded-lg bg-orange-600 hover:bg-orange-700 px-4 py-2 text-xs font-semibold text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default function BuyerDashboardPage() {
  return (
    <ProtectedRoute skeleton={<UserDashboardSkeleton includeHeader />}>
      <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"><UserDashboardSkeleton includeHeader /></div>}>
        <BuyerDashboardContent />
      </Suspense>
    </ProtectedRoute>
  );
}
