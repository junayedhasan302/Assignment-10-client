'use client';

import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  BarChart3,
  CreditCard,
  Layers,
  MessageSquare,
  Package,
  ShoppingBag,
  Store,
  User,
  Users,
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { formatCurrencyCode, formatCurrencyTotals, formatDate, formatOrderPrice, formatPrice } from '@/lib/config';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import { AdminDashboardSkeleton } from '@/components/ui/Skeletons';
import { EmptyState, ErrorState } from '@/components/ui/States';
import AnalyticsBars from '@/components/ui/AnalyticsBars';
import ProfileImageUploader from '@/components/ui/ProfileImageUploader';
import Select from '@/components/ui/Select';

function AdminDashboardContent() {
  const searchParams = useSearchParams();
  const { user, refreshUser } = useAuth();
  const { showToast } = useToast();

  const [tab, setTab] = useState(searchParams.get('tab') || 'overview');
  const [analytics, setAnalytics] = useState(null);
  const [users, setUsers] = useState([]);
  const [sellerStats, setSellerStats] = useState([]);
  const [applications, setApplications] = useState([]);
  const [listings, setListings] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [userSearch, setUserSearch] = useState('');
  const [appliedUserSearch, setAppliedUserSearch] = useState('');
  const [sellerFilter, setSellerFilter] = useState('');
  const [listingSearch, setListingSearch] = useState('');
  const [appliedListingSearch, setAppliedListingSearch] = useState('');
  const [listingStatus, setListingStatus] = useState('all');
  const [listingSort, setListingSort] = useState('newest');
  const [orderSearch, setOrderSearch] = useState('');
  const [appliedOrderSearch, setAppliedOrderSearch] = useState('');
  const [orderStatus, setOrderStatus] = useState('');
  const [orderStartDate, setOrderStartDate] = useState('');
  const [orderEndDate, setOrderEndDate] = useState('');
  const [catForm, setCatForm] = useState({ name: '', description: '' });
  const [editingCatId, setEditingCatId] = useState(null);
  const [confirmState, setConfirmState] = useState(null);

  const abortRef = useRef(null);
  const requestIdRef = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => setAppliedUserSearch(userSearch), 400);
    return () => clearTimeout(timer);
  }, [userSearch]);

  useEffect(() => {
    const timer = setTimeout(() => setAppliedListingSearch(listingSearch), 400);
    return () => clearTimeout(timer);
  }, [listingSearch]);

  useEffect(() => {
    const timer = setTimeout(() => setAppliedOrderSearch(orderSearch), 400);
    return () => clearTimeout(timer);
  }, [orderSearch]);

  useEffect(() => {
    return () => {
      if (abortRef.current) abortRef.current.abort();
    };
  }, []);

  const loadData = useCallback(async () => {
    const reqId = ++requestIdRef.current;
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError('');
    try {
      const opts = { signal: controller.signal };
      const [an, us, ss, app, li, cat, ord, tx, rev] = await Promise.all([
        apiFetch('/api/analytics/admin', opts),
        apiFetch(`/api/users?search=${encodeURIComponent(appliedUserSearch)}`, opts),
        apiFetch('/api/users/sellers/stats', opts),
        apiFetch('/api/seller-applications', opts),
        apiFetch(
          `/api/listings/admin/all?search=${encodeURIComponent(appliedListingSearch)}&status=${encodeURIComponent(listingStatus)}&sort=${encodeURIComponent(listingSort)}`,
          opts
        ),
        apiFetch('/api/categories?includeInactive=true', opts),
        apiFetch(
          `/api/orders?search=${encodeURIComponent(appliedOrderSearch)}&status=${encodeURIComponent(orderStatus)}&startDate=${encodeURIComponent(orderStartDate)}&endDate=${encodeURIComponent(orderEndDate)}`,
          opts
        ),
        apiFetch('/api/payments', opts),
        apiFetch('/api/reviews', opts),
      ]);
      if (reqId !== requestIdRef.current) return;
      setAnalytics(an.data);
      setUsers(us.data?.users || []);
      setSellerStats(ss.data?.sellers || []);
      setApplications(app.data?.applications || []);
      setListings(li.data?.listings || []);
      setCategories(cat.data?.categories || []);
      setOrders(ord.data?.orders || []);
      setTransactions(tx.data?.transactions || []);
      setReviews(rev.data?.reviews || []);
    } catch (err) {
      if (err?.name === 'AbortError' || controller.signal.aborted) return;
      if (reqId !== requestIdRef.current) return;
      setError(err.message || 'Failed to load admin dashboard.');
    } finally {
      if (reqId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, [appliedUserSearch, appliedListingSearch, listingStatus, listingSort, appliedOrderSearch, orderStatus, orderStartDate, orderEndDate]);

  useEffect(() => {
    Promise.resolve().then(() => loadData());
  }, [loadData]);

  const runAction = async (fn, successMsg) => {
    try {
      await fn();
      showToast(successMsg, 'success');
      setConfirmState(null);
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
      setConfirmState(null);
    }
  };

  const handleSaveCategory = async (e) => {
    e.preventDefault();
    if (editingCatId) {
      await runAction(
        () => apiFetch(`/api/categories/${editingCatId}`, { method: 'PATCH', body: catForm }),
        'Category updated.'
      );
      setEditingCatId(null);
    } else {
      await runAction(
        () => apiFetch('/api/categories', { method: 'POST', body: catForm }),
        'Category created.'
      );
    }
    setCatForm({ name: '', description: '' });
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'sellers', label: 'Seller Apps', icon: Store },
    { id: 'listings', label: 'Listings', icon: Package },
    { id: 'categories', label: 'Categories', icon: Layers },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
    { id: 'transactions', label: 'Transactions', icon: CreditCard },
    { id: 'reviews', label: 'Reviews', icon: MessageSquare },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-100">Admin Control Center</h1>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          Platform moderation, user & seller management, category control, and analytics.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-stone-200 dark:border-stone-800 pb-3">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                tab === t.id
                  ? 'border-orange-600 bg-orange-600 text-white'
                  : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:hover:bg-stone-800'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {loading ? (
        <AdminDashboardSkeleton />
      ) : error ? (
        <ErrorState message={error} onRetry={loadData} />
      ) : (
        <>
          {tab === 'overview' && analytics ? (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
                <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4">
                  <p className="text-xs text-stone-500 dark:text-stone-400">Total Users</p>
                  <p className="mt-1.5 text-2xl font-bold">{analytics.totalUsers}</p>
                </div>
                <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4">
                  <p className="text-xs text-stone-500 dark:text-stone-400">Total Sellers</p>
                  <p className="mt-1.5 text-2xl font-bold">{analytics.totalSellers}</p>
                </div>
                <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4">
                  <p className="text-xs text-stone-500 dark:text-stone-400">Pending Apps</p>
                  <p className="mt-1.5 text-2xl font-bold text-amber-600">{analytics.pendingSellerApplications}</p>
                </div>
                <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4">
                  <p className="text-xs text-stone-500 dark:text-stone-400">Total Listings</p>
                  <p className="mt-1.5 text-2xl font-bold">{analytics.totalListings}</p>
                </div>
                <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4">
                  <p className="text-xs text-stone-500 dark:text-stone-400">Total Orders</p>
                  <p className="mt-1.5 text-2xl font-bold">{analytics.totalOrders}</p>
                </div>
                <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4">
                  <p className="text-xs text-stone-500 dark:text-stone-400">Revenue</p>
                  {(() => {
                    const revLabels = formatCurrencyTotals(analytics.totalRevenueByCurrency);
                    if (revLabels.length === 0) {
                      return <p className="mt-1.5 text-lg font-bold text-stone-500 dark:text-stone-400">No paid orders</p>;
                    }
                    return (
                      <div className="mt-1.5 space-y-0.5">
                        {revLabels.map((label) => (
                          <p key={label} className="text-base font-bold text-orange-600 dark:text-orange-400">{label}</p>
                        ))}
                      </div>
                    );
                  })()}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-3">
                  <h2 className="text-base font-semibold">Popular Categories</h2>
                  <AnalyticsBars
                    items={analytics.popularCategories || []}
                    labelKey="name"
                    valueKey="count"
                    formatValue={(v) => `${v} listing(s)`}
                    emptyText="No approved listings categorized yet."
                  />
                </div>

                <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-3">
                  <h2 className="text-base font-semibold">Monthly Order Trends (By Currency)</h2>
                  <AnalyticsBars
                    items={(analytics.monthlyOrderTrendsByCurrency || analytics.monthlyOrderTrends || []).map((item) => ({
                      ...item,
                      label: item.currency ? `${item.month} (${formatCurrencyCode(item.currency)})` : item.month,
                    }))}
                    labelKey="label"
                    valueKey="revenue"
                    formatValue={(v, item) => `${formatOrderPrice(v, item.currency)} (${item.orders} order${item.orders === 1 ? '' : 's'})`}
                    emptyText="No orders recorded yet."
                  />
                </div>
              </div>
            </div>
          ) : null}

          {tab === 'users' ? (
            <div className="space-y-4">
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Search users by name or email..."
                className="w-full max-w-sm rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 px-4 py-2 text-sm"
              />
              <div className="space-y-2.5">
                {users.map((u) => {
                  const uid = u._id || u.id;
                  return (
                    <div key={uid} className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold text-sm text-stone-900 dark:text-stone-100 flex flex-wrap items-center gap-1.5">
                          <span>{u.name}</span>
                          {u.isVerified ? (
                            <span className="rounded-full border border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/60 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                              Verified
                            </span>
                          ) : null}
                          {u.isBanned ? <span className="text-rose-600 text-xs">(Banned)</span> : null}
                        </p>
                        <p className="text-xs text-stone-500 dark:text-stone-400">
                          {u.email} &middot; Role: <span className="capitalize font-medium">{u.role}</span>
                          {u.sellerStatus ? ` (${u.sellerStatus})` : ''}
                        </p>
                      </div>
                      {u.role !== 'admin' ? (
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmState({
                                title: u.isVerified ? 'Remove Verification' : 'Verify User Account',
                                description: u.isVerified
                                  ? `Remove verified account badge from ${u.email}?`
                                  : `Mark ${u.email} as a verified account?`,
                                onConfirm: () =>
                                  runAction(
                                    () =>
                                      apiFetch(`/api/users/${uid}/verify`, {
                                        method: 'PATCH',
                                        body: { isVerified: !u.isVerified },
                                      }),
                                    u.isVerified ? 'User verification removed.' : 'User account verified.'
                                  ),
                              })
                            }
                            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                              u.isVerified
                                ? 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300'
                                : 'border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                            }`}
                          >
                            {u.isVerified ? 'Unverify' : 'Verify'}
                          </button>
                          {u.role === 'user' ? (
                            <button
                              type="button"
                              onClick={() =>
                                runAction(
                                  () => apiFetch(`/api/users/${uid}/promote-seller`, { method: 'PATCH' }),
                                  'User promoted to approved seller.'
                                )
                              }
                              className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800"
                            >
                              Promote to Seller
                            </button>
                          ) : null}
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmState({
                                title: u.isBanned ? 'Unban User' : 'Ban User',
                                description: `Are you sure you want to ${u.isBanned ? 'unban' : 'ban'} ${u.email}?`,
                                onConfirm: () =>
                                  runAction(
                                    () =>
                                      apiFetch(`/api/users/${uid}/ban`, {
                                        method: 'PATCH',
                                        body: { isBanned: !u.isBanned },
                                      }),
                                    u.isBanned ? 'User unbanned.' : 'User banned.'
                                  ),
                              })
                            }
                            className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600"
                          >
                            {u.isBanned ? 'Unban' : 'Ban'}
                          </button>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          {tab === 'sellers' ? (
            <div className="space-y-8">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100">Sellers Directory</h2>
                  <Select
                    size="sm"
                    ariaLabel="Filter sellers by status"
                    value={sellerFilter}
                    onChange={setSellerFilter}
                    className="w-48"
                    options={[
                      { value: '', label: 'All Seller Statuses' },
                      { value: 'approved', label: 'Approved' },
                      { value: 'pending', label: 'Pending' },
                      { value: 'rejected', label: 'Rejected / Suspended' },
                    ]}
                  />
                </div>
                {sellerStats
                  .filter((u) => !sellerFilter || u.sellerStatus === sellerFilter)
                  .map((s) => {
                    const sid = s._id || s.id;
                    return (
                      <div key={sid} className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-semibold text-sm text-stone-900 dark:text-stone-100">{s.businessName || s.name}</p>
                          <p className="text-xs text-stone-500 dark:text-stone-400">
                            {s.email} &middot; Status: <span className="capitalize font-semibold">{s.sellerStatus}</span>
                            {' · '}Listings: {s.totalListings || 0} &middot; Sales: {s.totalOrders || 0} &middot; Revenue:{' '}
                            {(() => {
                              const revLabels = formatCurrencyTotals(s.totalRevenueByCurrency);
                              return revLabels.length > 0 ? revLabels.join(' · ') : 'No paid sales';
                            })()}
                          </p>
                        </div>
                        {s.sellerStatus === 'approved' ? (
                          <button
                            type="button"
                            onClick={() =>
                              setConfirmState({
                                title: 'Suspend Seller',
                                description: `Suspend seller privileges for ${s.businessName || s.email}?`,
                                onConfirm: () =>
                                  runAction(
                                    () => apiFetch(`/api/users/${sid}/suspend-seller`, { method: 'PATCH' }),
                                    'Seller suspended.'
                                  ),
                              })
                            }
                            className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600"
                          >
                            Suspend Seller
                          </button>
                        ) : null}
                      </div>
                    );
                  })}
              </div>

              <div className="space-y-3">
                <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100">Seller Applications</h2>
                {applications.length === 0 ? (
                  <EmptyState title="No seller applications" />
                ) : (
                  applications.map((app) => (
                    <div key={app._id} className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-stone-900 dark:text-stone-100">{app.businessName}</p>
                        <p className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">{app.businessDescription}</p>
                        <p className="text-[11px] text-stone-400 dark:text-stone-500 mt-1">
                          Status: <span className="capitalize font-semibold">{app.status}</span> &middot; {formatDate(app.createdAt)}
                        </p>
                      </div>
                      {app.status === 'pending' ? (
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              runAction(
                                () =>
                                  apiFetch(`/api/seller-applications/${app._id}/review`, {
                                    method: 'PATCH',
                                    body: { status: 'approved' },
                                  }),
                                'Seller application approved.'
                              )
                            }
                            className="rounded-lg bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              runAction(
                                () =>
                                  apiFetch(`/api/seller-applications/${app._id}/review`, {
                                    method: 'PATCH',
                                    body: { status: 'rejected' },
                                  }),
                                'Seller application rejected.'
                              )
                            }
                            className="rounded-lg border border-rose-200 px-3.5 py-1.5 text-xs font-semibold text-rose-600"
                          >
                            Reject
                          </button>
                        </div>
                      ) : null}
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : null}

          {tab === 'listings' ? (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <input
                  type="text"
                  value={listingSearch}
                  onChange={(e) => setListingSearch(e.target.value)}
                  placeholder="Search listings..."
                  className="w-full sm:w-64 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 px-3.5 py-2 text-xs"
                />
                <Select
                  size="sm"
                  ariaLabel="Filter listings by status"
                  value={listingStatus}
                  onChange={setListingStatus}
                  className="w-40"
                  options={[
                    { value: 'all', label: 'All Statuses' },
                    { value: 'pending', label: 'Pending' },
                    { value: 'approved', label: 'Approved' },
                    { value: 'rejected', label: 'Rejected' },
                    { value: 'removed', label: 'Removed' },
                  ]}
                />
                <Select
                  size="sm"
                  ariaLabel="Sort admin listings"
                  value={listingSort}
                  onChange={setListingSort}
                  className="w-44"
                  options={[
                    { value: 'newest', label: 'Newest First' },
                    { value: 'price_asc', label: 'Price Low-High' },
                    { value: 'price_desc', label: 'Price High-Low' },
                    { value: 'popular', label: 'Most Viewed' },
                  ]}
                />
              </div>
              {listings.length === 0 ? (
                <EmptyState title="No listings found" />
              ) : (
                <div className="space-y-3">
                  {listings.map((item) => (
                  <div key={item._id} className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-stone-900 dark:text-stone-100">{item.title}</p>
                      <p className="text-xs text-stone-500 dark:text-stone-400">
                        {formatPrice(item.price)} &middot; Status: <span className="capitalize font-semibold">{item.status}</span>
                        {item.isFeatured ? ' · Featured' : ''}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {item.status !== 'approved' ? (
                        <button
                          type="button"
                          onClick={() =>
                            runAction(
                              () =>
                                apiFetch(`/api/listings/${item._id}/moderate`, {
                                  method: 'PATCH',
                                  body: { status: 'approved' },
                                }),
                              'Listing approved.'
                            )
                          }
                          className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          Approve
                        </button>
                      ) : null}
                      {item.status !== 'rejected' ? (
                        <button
                          type="button"
                          onClick={() =>
                            runAction(
                              () =>
                                apiFetch(`/api/listings/${item._id}/moderate`, {
                                  method: 'PATCH',
                                  body: { status: 'rejected' },
                                }),
                              'Listing rejected.'
                            )
                          }
                          className="rounded-lg border border-amber-200 px-3 py-1.5 text-xs font-semibold text-amber-700"
                        >
                          Reject
                        </button>
                      ) : null}
                      <button
                        type="button"
                        onClick={() =>
                          runAction(
                            () =>
                              apiFetch(`/api/listings/${item._id}/moderate`, {
                                method: 'PATCH',
                                body: { isFeatured: !item.isFeatured },
                              }),
                            item.isFeatured ? 'Listing unfeatured.' : 'Listing featured.'
                          )
                        }
                        className="rounded-lg border border-stone-200 dark:border-stone-700 px-3 py-1.5 text-xs font-semibold text-stone-700 dark:text-stone-300"
                      >
                        {item.isFeatured ? 'Unfeature' : 'Feature'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmState({
                            title: 'Remove Listing',
                            description: `Remove "${item.title}" from the marketplace?`,
                            onConfirm: () =>
                              runAction(
                                () => apiFetch(`/api/listings/${item._id}`, { method: 'DELETE' }),
                                'Listing removed.'
                              ),
                          })
                        }
                        className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
                </div>
              )}
            </div>
          ) : null}

          {tab === 'categories' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <form onSubmit={handleSaveCategory} className="lg:col-span-4 rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 space-y-3">
                <h2 className="text-base font-semibold">{editingCatId ? 'Edit Category' : 'Add Category'}</h2>
                <input
                  type="text"
                  required
                  value={catForm.name}
                  onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                  placeholder="Category name"
                  className="w-full rounded-xl border border-stone-200 dark:border-stone-800 px-3 py-2 text-sm"
                />
                <textarea
                  rows={2}
                  value={catForm.description}
                  onChange={(e) => setCatForm({ ...catForm, description: e.target.value })}
                  placeholder="Description"
                  className="w-full rounded-xl border border-stone-200 dark:border-stone-800 px-3 py-2 text-sm"
                />
                <div className="flex gap-2">
                  <button type="submit" className="flex-1 rounded-xl bg-orange-600 hover:bg-orange-700 py-2.5 text-xs font-semibold text-white">
                    {editingCatId ? 'Update Category' : 'Create Category'}
                  </button>
                  {editingCatId ? (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCatId(null);
                        setCatForm({ name: '', description: '' });
                      }}
                      className="rounded-xl border px-3 py-2.5 text-xs font-semibold"
                    >
                      Cancel
                    </button>
                  ) : null}
                </div>
              </form>

              <div className="lg:col-span-8 space-y-2.5">
                {categories.map((cat) => (
                  <div key={cat._id} className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-sm text-stone-900 dark:text-stone-100">{cat.name}</p>
                      <p className="text-xs text-stone-500 dark:text-stone-400">{cat.description || 'No description'}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingCatId(cat._id);
                          setCatForm({ name: cat.name, description: cat.description || '' });
                        }}
                        className="rounded-lg border border-stone-200 dark:border-stone-700 px-3 py-1.5 text-xs font-semibold text-stone-700 dark:text-stone-300"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setConfirmState({
                            title: 'Delete Category',
                            description: `Delete "${cat.name}"? Categories with attached listings cannot be deleted.`,
                            onConfirm: () =>
                              runAction(
                                () => apiFetch(`/api/categories/${cat._id}`, { method: 'DELETE' }),
                                'Category deleted.'
                              ),
                          })
                        }
                        className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {tab === 'orders' ? (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-3">
                <input
                  type="text"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="Search order ID, item, or user ID..."
                  className="w-full sm:w-64 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 px-3.5 py-2 text-xs"
                />
                <Select
                  size="sm"
                  ariaLabel="Filter orders by status"
                  value={orderStatus}
                  onChange={setOrderStatus}
                  className="w-40"
                  options={[
                    { value: '', label: 'All Statuses' },
                    { value: 'pending', label: 'Pending' },
                    { value: 'confirmed', label: 'Confirmed' },
                    { value: 'shipped', label: 'Shipped' },
                    { value: 'delivered', label: 'Delivered' },
                    { value: 'cancelled', label: 'Cancelled' },
                    { value: 'refunded', label: 'Refunded' },
                  ]}
                />
                <input
                  type="date"
                  value={orderStartDate}
                  onChange={(e) => setOrderStartDate(e.target.value)}
                  className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 px-3 py-2 text-xs"
                />
                <input
                  type="date"
                  value={orderEndDate}
                  onChange={(e) => setOrderEndDate(e.target.value)}
                  className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 px-3 py-2 text-xs"
                />
              </div>
              {orders.length === 0 ? (
                <EmptyState title="No orders yet" />
              ) : (
                <div className="space-y-3">
                  {orders.map((o) => (
                  <div key={o._id} className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-sm text-stone-900 dark:text-stone-100">{o.listingTitle}</p>
                      <p className="text-xs text-stone-500 dark:text-stone-400">
                        Order: {o.status} &middot; Payment: {o.paymentStatus} &middot; {formatDate(o.createdAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-sm text-orange-600 dark:text-orange-400">{formatOrderPrice(o.amount, o.currency)}</span>
                      {o.paymentStatus === 'paid' && o.status !== 'refunded' ? (
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmState({
                              title: 'Refund Order',
                              description: `Mark order ${o._id} as refunded?`,
                              onConfirm: () =>
                                runAction(
                                  () => apiFetch(`/api/orders/${o._id}/refund`, { method: 'PATCH' }),
                                  'Order refunded.'
                                ),
                            })
                          }
                          className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600"
                        >
                          Refund
                        </button>
                      ) : null}
                    </div>
                  </div>
                ))}
                </div>
              )}
            </div>
          ) : null}

          {tab === 'transactions' ? (
            transactions.length === 0 ? (
              <EmptyState title="No transactions yet" />
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-stone-200 dark:border-stone-800 bg-[#fffbf7] dark:bg-stone-950 text-stone-600 dark:text-stone-400">
                    <tr>
                      <th className="px-4 py-3">Transaction ID</th>
                      <th className="px-4 py-3">Order ID</th>
                      <th className="px-4 py-3">Amount</th>
                      <th className="px-4 py-3">Currency</th>
                      <th className="px-4 py-3">Method</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {transactions.map((tx) => (
                      <tr key={tx._id}>
                        <td className="px-4 py-3 font-mono">{tx.transactionId}</td>
                        <td className="px-4 py-3 font-mono">{tx.orderId}</td>
                        <td className="px-4 py-3 font-semibold">{formatOrderPrice(tx.amount, tx.currency || tx.gatewayResponse?.currency)}</td>
                        <td className="px-4 py-3 font-mono">{formatCurrencyCode(tx.currency || tx.gatewayResponse?.currency)}</td>
                        <td className="px-4 py-3 capitalize">{tx.method}</td>
                        <td className="px-4 py-3 capitalize font-semibold">{tx.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          ) : null}

          {tab === 'reviews' ? (
            reviews.length === 0 ? (
              <EmptyState title="No reviews yet" />
            ) : (
              <div className="space-y-3">
                {reviews.map((rev) => (
                  <div key={rev._id} className="rounded-2xl border border-stone-200 bg-white p-4 flex items-center justify-between gap-4 dark:border-stone-800 dark:bg-stone-900">
                    <div>
                      <p className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                        {rev.reviewerName} &middot; {rev.rating}/5
                      </p>
                      <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">{rev.comment || 'No comment'}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmState({
                          title: 'Delete Review',
                          description: 'Remove this review permanently?',
                          onConfirm: () =>
                            runAction(
                              () => apiFetch(`/api/reviews/${rev._id}`, { method: 'DELETE' }),
                              'Review removed.'
                            ),
                        })
                      }
                      className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 dark:border-red-900 dark:text-red-400"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )
          ) : null}

          {tab === 'profile' ? (
            <div className="max-w-xl rounded-2xl border border-stone-200 bg-white p-6 space-y-5 dark:border-stone-800 dark:bg-stone-900">
              <h2 className="font-heading text-lg font-bold text-stone-900 dark:text-stone-100">
                Admin Profile Settings
              </h2>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                Signed in as <span className="font-semibold">{user?.email}</span>
              </p>
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-2">
                  Profile Photo
                </label>
                <ProfileImageUploader
                  currentImage={user?.profileImage || ''}
                  userName={user?.name || 'Admin'}
                  onUploaded={async () => {
                    await refreshUser(true);
                    showToast('Admin profile photo updated.', 'success');
                  }}
                />
              </div>
            </div>
          ) : null}
        </>
      )}

      <ConfirmDialog
        open={Boolean(confirmState)}
        title={confirmState?.title || 'Confirm'}
        description={confirmState?.description || ''}
        confirmLabel="Confirm"
        destructive
        onConfirm={confirmState?.onConfirm}
        onCancel={() => setConfirmState(null)}
      />
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={['admin']} skeleton={<AdminDashboardSkeleton includeHeader />}>
      <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"><AdminDashboardSkeleton includeHeader /></div>}>
        <AdminDashboardContent />
      </Suspense>
    </ProtectedRoute>
  );
}
