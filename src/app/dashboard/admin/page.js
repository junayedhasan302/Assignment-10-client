'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  BarChart3,
  CreditCard,
  Layers,
  MessageSquare,
  Package,
  ShoppingBag,
  Store,
  Users,
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { formatDate, formatPrice } from '@/lib/config';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useToast } from '@/components/ui/ToastProvider';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import { DashboardSkeleton } from '@/components/ui/Skeletons';
import { EmptyState, ErrorState } from '@/components/ui/States';

function AdminDashboardContent() {
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  const [tab, setTab] = useState(searchParams.get('tab') || 'overview');
  const [analytics, setAnalytics] = useState(null);
  const [users, setUsers] = useState([]);
  const [applications, setApplications] = useState([]);
  const [listings, setListings] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [userSearch, setUserSearch] = useState('');
  const [catForm, setCatForm] = useState({ name: '', description: '' });
  const [confirmState, setConfirmState] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [an, us, app, li, cat, ord, tx, rev] = await Promise.all([
        apiFetch('/api/analytics/admin'),
        apiFetch(`/api/users?search=${encodeURIComponent(userSearch)}`),
        apiFetch('/api/seller-applications'),
        apiFetch('/api/listings/admin/all'),
        apiFetch('/api/categories?includeInactive=true'),
        apiFetch('/api/orders'),
        apiFetch('/api/payments'),
        apiFetch('/api/reviews'),
      ]);
      setAnalytics(an.data);
      setUsers(us.data?.users || []);
      setApplications(app.data?.applications || []);
      setListings(li.data?.listings || []);
      setCategories(cat.data?.categories || []);
      setOrders(ord.data?.orders || []);
      setTransactions(tx.data?.transactions || []);
      setReviews(rev.data?.reviews || []);
    } catch (err) {
      setError(err.message || 'Failed to load admin dashboard.');
    } finally {
      setLoading(false);
    }
  }, [userSearch]);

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

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    await runAction(
      () => apiFetch('/api/categories', { method: 'POST', body: catForm }),
      'Category created.'
    );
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
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900">Admin Control Center</h1>
        <p className="text-sm text-zinc-600">
          Platform moderation, user & seller management, category control, and analytics.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-[#e5e0d8] pb-3">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                tab === t.id
                  ? 'bg-[#0f3d3e] text-white'
                  : 'bg-white border border-[#e5e0d8] text-zinc-700 hover:bg-zinc-50'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {loading ? (
        <DashboardSkeleton />
      ) : error ? (
        <ErrorState message={error} onRetry={loadData} />
      ) : (
        <>
          {tab === 'overview' && analytics ? (
            <div className="space-y-6">
              <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
                <div className="rounded-2xl border border-[#e5e0d8] bg-white p-4">
                  <p className="text-xs text-zinc-500">Total Users</p>
                  <p className="mt-1.5 text-2xl font-bold">{analytics.totalUsers}</p>
                </div>
                <div className="rounded-2xl border border-[#e5e0d8] bg-white p-4">
                  <p className="text-xs text-zinc-500">Total Sellers</p>
                  <p className="mt-1.5 text-2xl font-bold">{analytics.totalSellers}</p>
                </div>
                <div className="rounded-2xl border border-[#e5e0d8] bg-white p-4">
                  <p className="text-xs text-zinc-500">Pending Apps</p>
                  <p className="mt-1.5 text-2xl font-bold text-amber-600">{analytics.pendingSellerApplications}</p>
                </div>
                <div className="rounded-2xl border border-[#e5e0d8] bg-white p-4">
                  <p className="text-xs text-zinc-500">Total Listings</p>
                  <p className="mt-1.5 text-2xl font-bold">{analytics.totalListings}</p>
                </div>
                <div className="rounded-2xl border border-[#e5e0d8] bg-white p-4">
                  <p className="text-xs text-zinc-500">Total Orders</p>
                  <p className="mt-1.5 text-2xl font-bold">{analytics.totalOrders}</p>
                </div>
                <div className="rounded-2xl border border-[#e5e0d8] bg-white p-4">
                  <p className="text-xs text-zinc-500">Revenue</p>
                  <p className="mt-1.5 text-xl font-bold text-[#0f3d3e]">{formatPrice(analytics.totalRevenue)}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-[#e5e0d8] bg-white p-6 space-y-3">
                  <h2 className="text-base font-semibold">Popular Categories</h2>
                  {analytics.popularCategories?.length === 0 ? (
                    <p className="text-xs text-zinc-500">No approved listings categorized yet.</p>
                  ) : (
                    analytics.popularCategories.map((c) => (
                      <div key={c.categoryId} className="flex justify-between rounded-xl bg-[#faf8f5] px-4 py-2 text-sm">
                        <span className="font-medium">{c.name}</span>
                        <span className="font-bold text-[#0f3d3e]">{c.count} listing(s)</span>
                      </div>
                    ))
                  )}
                </div>

                <div className="rounded-2xl border border-[#e5e0d8] bg-white p-6 space-y-3">
                  <h2 className="text-base font-semibold">Monthly Order Trends</h2>
                  {analytics.monthlyOrderTrends?.length === 0 ? (
                    <p className="text-xs text-zinc-500">No orders recorded yet.</p>
                  ) : (
                    analytics.monthlyOrderTrends.map((m) => (
                      <div key={m.month} className="flex justify-between rounded-xl bg-[#faf8f5] px-4 py-2 text-sm">
                        <span className="font-medium">{m.month}</span>
                        <span className="text-zinc-500">{m.orders} orders</span>
                        <span className="font-bold text-[#0f3d3e]">{formatPrice(m.revenue)}</span>
                      </div>
                    ))
                  )}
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
                className="w-full max-w-sm rounded-xl border border-[#e5e0d8] bg-white px-4 py-2 text-sm"
              />
              <div className="space-y-2.5">
                {users.map((u) => {
                  const uid = u._id || u.id;
                  return (
                    <div key={uid} className="rounded-2xl border border-[#e5e0d8] bg-white p-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold text-sm text-zinc-900">
                          {u.name} {u.isBanned ? <span className="text-rose-600 text-xs">(Banned)</span> : null}
                        </p>
                        <p className="text-xs text-zinc-500">
                          {u.email} &middot; Role: <span className="capitalize font-medium">{u.role}</span>
                          {u.sellerStatus ? ` (${u.sellerStatus})` : ''}
                        </p>
                      </div>
                      {u.role !== 'admin' ? (
                        <div className="flex gap-2">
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
            applications.length === 0 ? (
              <EmptyState title="No seller applications" />
            ) : (
              <div className="space-y-3">
                {applications.map((app) => (
                  <div key={app._id} className="rounded-2xl border border-[#e5e0d8] bg-white p-5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-zinc-900">{app.businessName}</p>
                      <p className="text-xs text-zinc-600 mt-0.5">{app.businessDescription}</p>
                      <p className="text-[11px] text-zinc-400 mt-1">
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
                ))}
              </div>
            )
          ) : null}

          {tab === 'listings' ? (
            listings.length === 0 ? (
              <EmptyState title="No listings found" />
            ) : (
              <div className="space-y-3">
                {listings.map((item) => (
                  <div key={item._id} className="rounded-2xl border border-[#e5e0d8] bg-white p-5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-zinc-900">{item.title}</p>
                      <p className="text-xs text-zinc-500">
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
                        className="rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-700"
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
            )
          ) : null}

          {tab === 'categories' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <form onSubmit={handleCreateCategory} className="lg:col-span-4 rounded-2xl border border-[#e5e0d8] bg-white p-5 space-y-3">
                <h2 className="text-base font-semibold">Add Category</h2>
                <input
                  type="text"
                  required
                  value={catForm.name}
                  onChange={(e) => setCatForm({ ...catForm, name: e.target.value })}
                  placeholder="Category name"
                  className="w-full rounded-xl border border-[#e5e0d8] px-3 py-2 text-sm"
                />
                <textarea
                  rows={2}
                  value={catForm.description}
                  onChange={(e) => setCatForm({ ...catForm, description: e.target.value })}
                  placeholder="Description"
                  className="w-full rounded-xl border border-[#e5e0d8] px-3 py-2 text-sm"
                />
                <button type="submit" className="w-full rounded-xl bg-[#0f3d3e] py-2.5 text-xs font-semibold text-white">
                  Create Category
                </button>
              </form>

              <div className="lg:col-span-8 space-y-2.5">
                {categories.map((cat) => (
                  <div key={cat._id} className="rounded-2xl border border-[#e5e0d8] bg-white p-4 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-sm text-zinc-900">{cat.name}</p>
                      <p className="text-xs text-zinc-500">{cat.description || 'No description'}</p>
                    </div>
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
                ))}
              </div>
            </div>
          ) : null}

          {tab === 'orders' ? (
            orders.length === 0 ? (
              <EmptyState title="No orders yet" />
            ) : (
              <div className="space-y-3">
                {orders.map((o) => (
                  <div key={o._id} className="rounded-2xl border border-[#e5e0d8] bg-white p-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-sm text-zinc-900">{o.listingTitle}</p>
                      <p className="text-xs text-zinc-500">
                        Order: {o.status} &middot; Payment: {o.paymentStatus} &middot; {formatDate(o.createdAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-sm text-[#0f3d3e]">{formatPrice(o.amount)}</span>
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
            )
          ) : null}

          {tab === 'transactions' ? (
            transactions.length === 0 ? (
              <EmptyState title="No transactions yet" />
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-[#e5e0d8] bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#e5e0d8] bg-[#faf8f5] text-zinc-600">
                    <tr>
                      <th className="px-4 py-3">Transaction ID</th>
                      <th className="px-4 py-3">Order ID</th>
                      <th className="px-4 py-3">Amount</th>
                      <th className="px-4 py-3">Method</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100">
                    {transactions.map((tx) => (
                      <tr key={tx._id}>
                        <td className="px-4 py-3 font-mono">{tx.transactionId}</td>
                        <td className="px-4 py-3 font-mono">{tx.orderId}</td>
                        <td className="px-4 py-3 font-semibold">{formatPrice(tx.amount)}</td>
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
                  <div key={rev._id} className="rounded-2xl border border-[#e5e0d8] bg-white p-4 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-zinc-900">
                        {rev.reviewerName} &middot; {rev.rating}/5
                      </p>
                      <p className="text-xs text-zinc-600 mt-1">{rev.comment || 'No comment'}</p>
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
                      className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )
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
    <ProtectedRoute allowedRoles={['admin']}>
      <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-8"><DashboardSkeleton /></div>}>
        <AdminDashboardContent />
      </Suspense>
    </ProtectedRoute>
  );
}
