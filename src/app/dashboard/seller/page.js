'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  BarChart3,
  Edit3,
  Package,
  PlusCircle,
  ShoppingBag,
  Trash2,
  Truck,
  User,
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { formatCurrencyCode, formatCurrencyTotals, formatDate, formatOrderPrice, formatPrice, LISTING_CONDITIONS } from '@/lib/config';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/components/auth/AuthProvider';
import { useToast } from '@/components/ui/ToastProvider';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import { SellerDashboardSkeleton } from '@/components/ui/Skeletons';
import { EmptyState, ErrorState } from '@/components/ui/States';
import AnalyticsBars from '@/components/ui/AnalyticsBars';
import ProfileImageUploader from '@/components/ui/ProfileImageUploader';
import Select from '@/components/ui/Select';

function SellerDashboardContent() {
  const searchParams = useSearchParams();
  const { user, refreshUser } = useAuth();
  const { showToast } = useToast();

  const [tab, setTab] = useState(searchParams.get('tab') || 'overview');
  const [analytics, setAnalytics] = useState(null);
  const [listings, setListings] = useState([]);
  const [sales, setSales] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(() => {
    const empty = {
      title: '',
      description: '',
      price: '',
      categoryId: '',
      condition: 'good',
      location: '',
      imageUrl: '',
    };
    if (typeof window === 'undefined') return empty;
    try {
      const saved = window.sessionStorage.getItem('kena_becha_listing_draft');
      return saved ? { ...empty, ...JSON.parse(saved) } : empty;
    } catch {
      return empty;
    }
  });
  const [submitting, setSubmitting] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [profileForm, setProfileForm] = useState({
    name: '',
    phone: '',
    address: '',
    businessName: '',
    businessDescription: '',
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [anRes, listRes, salesRes, purRes, catRes] = await Promise.all([
        apiFetch('/api/analytics/seller'),
        apiFetch('/api/listings/seller/my'),
        apiFetch('/api/orders/seller/my'),
        apiFetch('/api/orders/my'),
        apiFetch('/api/categories', { auth: false }),
      ]);
      setAnalytics(anRes.data);
      setListings(listRes.data?.listings || []);
      setSales(salesRes.data?.orders || []);
      setPurchases(purRes.data?.orders || []);
      setCategories(catRes.data?.categories || []);
    } catch (err) {
      setError(err.message || 'Failed to load seller dashboard.');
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
          businessName: user.businessName || '',
          businessDescription: user.businessDescription || '',
        })
      );
    }
  }, [user]);

  useEffect(() => {
    if (editingId) return;
    try {
      window.sessionStorage.setItem('kena_becha_listing_draft', JSON.stringify(form));
    } catch {
      // Ignore storage quota errors
    }
  }, [form, editingId]);

  const handleListingSubmit = async (e) => {
    e.preventDefault();
    const trimmedImage = form.imageUrl.trim();
    if (trimmedImage && !/^https?:\/\//i.test(trimmedImage)) {
      showToast('Image URL must start with http:// or https://', 'error');
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        price: Number(form.price),
        categoryId: form.categoryId,
        condition: form.condition,
        location: form.location.trim(),
        images: trimmedImage ? [trimmedImage] : [],
      };

      if (editingId) {
        await apiFetch(`/api/listings/${editingId}`, { method: 'PATCH', body: payload });
        showToast('Listing updated.', 'success');
      } else {
        await apiFetch('/api/listings', { method: 'POST', body: payload });
        showToast('Listing created and submitted for admin approval.', 'success');
      }

      setEditingId(null);
      const cleared = { title: '', description: '', price: '', categoryId: '', condition: 'good', location: '', imageUrl: '' };
      setForm(cleared);
      try {
        window.sessionStorage.removeItem('kena_becha_listing_draft');
      } catch {
        // Ignore storage errors
      }
      setTab('listings');
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteListing = async () => {
    if (!deleteTarget) return;
    try {
      const res = await apiFetch(`/api/listings/${deleteTarget}`, { method: 'DELETE' });
      showToast(res.message, 'success');
      setDeleteTarget(null);
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleShipOrder = async (orderId) => {
    try {
      await apiFetch(`/api/orders/${orderId}/ship`, { method: 'PATCH' });
      showToast('Order marked as shipped.', 'success');
      loadData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      await apiFetch('/api/users/profile', { method: 'PATCH', body: profileForm });
      await refreshUser();
      showToast('Seller profile updated.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'listings', label: 'My Listings', icon: Package },
    { id: 'create', label: editingId ? 'Edit Listing' : 'Create Listing', icon: PlusCircle },
    { id: 'sales', label: 'My Sales', icon: Truck },
    { id: 'purchases', label: 'My Purchases', icon: ShoppingBag },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-100">Seller Dashboard</h1>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          {user?.businessName ? `${user.businessName} — ` : ''}Manage listings, incoming orders, and revenue.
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
        <SellerDashboardSkeleton />
      ) : error ? (
        <ErrorState message={error} onRetry={loadData} />
      ) : (
        <>
          {tab === 'overview' && analytics ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
                  <p className="text-xs text-stone-500 dark:text-stone-400">Total Listings</p>
                  <p className="mt-2 text-2xl font-bold text-stone-900 dark:text-stone-100">{analytics.totalListings}</p>
                  <p className="mt-1 text-[11px] text-stone-500 dark:text-stone-400">
                    Approved: {analytics.listingStatusDistribution.approved} &middot; Pending: {analytics.listingStatusDistribution.pending}
                  </p>
                </div>
                <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
                  <p className="text-xs text-stone-500 dark:text-stone-400">Orders Received</p>
                  <p className="mt-2 text-2xl font-bold text-stone-900 dark:text-stone-100">{analytics.totalOrders}</p>
                </div>
                <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
                  <p className="text-xs text-stone-500 dark:text-stone-400">Pending Shipments</p>
                  <p className="mt-2 text-2xl font-bold text-amber-600">{analytics.pendingShipments}</p>
                </div>
                <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
                  <p className="text-xs text-stone-500 dark:text-stone-400">Total Revenue</p>
                  {(() => {
                    const revLabels = formatCurrencyTotals(analytics.totalRevenueByCurrency);
                    if (revLabels.length === 0) {
                      return <p className="mt-2 text-2xl font-bold text-stone-500 dark:text-stone-400">No paid sales</p>;
                    }
                    return (
                      <div className="mt-2 space-y-1">
                        {revLabels.map((label) => (
                          <p key={label} className="text-xl font-bold text-orange-600 dark:text-orange-400">{label}</p>
                        ))}
                      </div>
                    );
                  })()}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-3">
                  <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100">Monthly Revenue Trends (By Currency)</h2>
                  <AnalyticsBars
                    items={(analytics.monthlyRevenueByCurrency || analytics.monthlyRevenue || []).map((item) => ({
                      ...item,
                      label: item.currency ? `${item.month} (${formatCurrencyCode(item.currency)})` : item.month,
                    }))}
                    labelKey="label"
                    valueKey="revenue"
                    formatValue={(v, item) => `${formatOrderPrice(v, item.currency)} (${item.orders} order${item.orders === 1 ? '' : 's'})`}
                    emptyText="No paid sales recorded yet."
                  />
                </div>

                <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-3">
                  <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100">Recent Orders</h2>
                  {!analytics.recentOrders || analytics.recentOrders.length === 0 ? (
                    <p className="text-xs text-stone-500 dark:text-stone-400">No incoming orders yet.</p>
                  ) : (
                    <div className="space-y-2">
                      {analytics.recentOrders.map((o) => (
                        <div key={o._id} className="flex items-center justify-between rounded-xl bg-[#fffbf7] dark:bg-stone-950 px-4 py-2.5 text-sm">
                          <div>
                            <p className="font-medium text-stone-900 dark:text-stone-100 line-clamp-1">{o.listingTitle}</p>
                            <p className="text-[11px] text-stone-500 dark:text-stone-400 capitalize">{o.status} &middot; {formatDate(o.createdAt)}</p>
                          </div>
                          <span className="font-bold text-orange-600 dark:text-orange-400">{formatOrderPrice(o.amount, o.currency)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : null}

          {tab === 'listings' ? (
            listings.length === 0 ? (
              <EmptyState
                title="No listings yet"
                description="Create your first pre-owned listing for admin approval."
                action={
                  <button
                    type="button"
                    onClick={() => setTab('create')}
                    className="rounded-xl bg-orange-600 hover:bg-orange-700 px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    Create Listing
                  </button>
                }
              />
            ) : (
              <div className="space-y-3">
                {listings.map((item) => (
                  <div key={item._id} className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-stone-900 dark:text-stone-100">{item.title}</h3>
                        <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-stone-800 dark:bg-stone-800 dark:text-stone-100">
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                        {formatPrice(item.price)} &middot; {item.location} &middot; {item.views || 0} views
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(item._id);
                          setForm({
                            title: item.title,
                            description: item.description,
                            price: String(item.price),
                            categoryId: item.categoryId,
                            condition: item.condition,
                            location: item.location,
                            imageUrl: item.images?.[0] || '',
                          });
                          setTab('create');
                        }}
                        className="inline-flex items-center gap-1 rounded-lg border border-stone-200 dark:border-stone-700 px-3 py-1.5 text-xs font-semibold text-stone-700 dark:text-stone-300"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item._id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-semibold text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : null}

          {tab === 'create' ? (
            <form onSubmit={handleListingSubmit} className="max-w-2xl rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-6 space-y-4">
              <h2 className="text-lg font-semibold text-stone-900 dark:text-stone-100">
                {editingId ? 'Edit Listing' : 'Create New Listing'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1">Title</label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full rounded-xl border border-stone-200 dark:border-stone-800 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1 text-stone-700 dark:text-stone-300">Category</label>
                  <Select
                    required
                    ariaLabel="Listing category"
                    placeholder="Select category"
                    value={form.categoryId}
                    onChange={(val) => setForm({ ...form, categoryId: val })}
                    options={categories.map((c) => ({ value: c._id, label: c.name }))}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1 text-stone-700 dark:text-stone-300">Condition</label>
                  <Select
                    ariaLabel="Listing condition"
                    value={form.condition}
                    onChange={(val) => setForm({ ...form, condition: val })}
                    options={LISTING_CONDITIONS}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Price (BDT)</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full rounded-xl border border-stone-200 dark:border-stone-800 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Location</label>
                  <input
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g. Dhaka"
                    className="w-full rounded-xl border border-stone-200 dark:border-stone-800 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1">Image URL</label>
                  <input
                    type="url"
                    value={form.imageUrl}
                    onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                    placeholder="https://..."
                    className="w-full rounded-xl border border-stone-200 dark:border-stone-800 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold mb-1">Description</label>
                  <textarea
                    rows={4}
                    required
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full rounded-xl border border-stone-200 dark:border-stone-800 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-xl bg-orange-600 hover:bg-orange-700 px-5 py-2.5 text-sm font-semibold text-white"
                >
                  {submitting ? 'Saving...' : editingId ? 'Update Listing' : 'Submit Listing'}
                </button>
                {editingId ? (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null);
                      setForm({ title: '', description: '', price: '', categoryId: '', condition: 'good', location: '', imageUrl: '' });
                    }}
                    className="rounded-xl border px-4 py-2.5 text-sm font-semibold"
                  >
                    Cancel Edit
                  </button>
                ) : null}
              </div>
            </form>
          ) : null}

          {tab === 'sales' ? (
            sales.length === 0 ? (
              <EmptyState title="No sales orders yet" description="Orders placed on your listings will appear here." />
            ) : (
              <div className="space-y-3">
                {sales.map((order) => (
                  <div key={order._id} className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-stone-900 dark:text-stone-100">{order.listingTitle}</h3>
                      <p className="text-xs text-stone-500 dark:text-stone-400">
                        {formatDate(order.createdAt)} &middot; Ship to: {order.shippingAddress}
                      </p>
                      <div className="mt-1.5 flex gap-2 text-[11px] font-semibold">
                        <span className="rounded-full bg-stone-100 px-2.5 py-0.5 capitalize text-stone-800 dark:bg-stone-800 dark:text-stone-100">Order: {order.status}</span>
                        <span className="rounded-full bg-green-100 px-2.5 py-0.5 capitalize text-green-800 dark:bg-green-950/60 dark:text-green-300">Payment: {order.paymentStatus}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-orange-600 dark:text-orange-400">{formatOrderPrice(order.amount, order.currency)}</span>
                      {order.status === 'confirmed' && order.paymentStatus === 'paid' ? (
                        <button
                          type="button"
                          onClick={() => handleShipOrder(order._id)}
                          className="rounded-lg bg-orange-600 hover:bg-orange-700 px-3.5 py-1.5 text-xs font-semibold text-white"
                        >
                          Mark Shipped
                        </button>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : null}

          {tab === 'purchases' ? (
            purchases.length === 0 ? (
              <EmptyState title="No purchases yet" description="Items you buy as a buyer will appear here." />
            ) : (
              <div className="space-y-3">
                {purchases.map((o) => (
                  <div key={o._id} className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-sm text-stone-900 dark:text-stone-100">{o.listingTitle}</p>
                      <p className="text-xs text-stone-500 dark:text-stone-400">{formatDate(o.createdAt)} &middot; Status: {o.status}</p>
                    </div>
                    <span className="font-bold text-orange-600 dark:text-orange-400 text-sm">{formatOrderPrice(o.amount, o.currency)}</span>
                  </div>
                ))}
              </div>
            )
          ) : null}

          {tab === 'profile' ? (
            <form onSubmit={handleSaveProfile} className="max-w-xl rounded-2xl border border-stone-200 bg-white p-6 space-y-5 dark:border-stone-800 dark:bg-stone-900">
              <h2 className="font-heading text-lg font-bold text-stone-900 dark:text-stone-100">Seller Profile</h2>
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-2">
                  Profile Photo
                </label>
                <ProfileImageUploader
                  currentImage={user?.profileImage || ''}
                  userName={user?.name || 'Seller'}
                  onUploaded={async () => {
                    await refreshUser(true);
                    showToast('Profile photo updated.', 'success');
                  }}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1 text-stone-700 dark:text-stone-300">Full Name</label>
                <input
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  className="w-full rounded-xl border border-stone-200 bg-white dark:bg-stone-900 px-3.5 py-2.5 text-sm dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1 text-stone-700 dark:text-stone-300">Business Name</label>
                <input
                  type="text"
                  required
                  value={profileForm.businessName}
                  onChange={(e) => setProfileForm({ ...profileForm, businessName: e.target.value })}
                  className="w-full rounded-xl border border-stone-200 bg-white dark:bg-stone-900 px-3.5 py-2.5 text-sm dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1 text-stone-700 dark:text-stone-300">Business Description</label>
                <textarea
                  rows={3}
                  value={profileForm.businessDescription}
                  onChange={(e) => setProfileForm({ ...profileForm, businessDescription: e.target.value })}
                  className="w-full rounded-xl border border-stone-200 bg-white dark:bg-stone-900 px-3.5 py-2.5 text-sm dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1 text-stone-700 dark:text-stone-300">Phone</label>
                <input
                  type="text"
                  value={profileForm.phone}
                  onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                  className="w-full rounded-xl border border-stone-200 bg-white dark:bg-stone-900 px-3.5 py-2.5 text-sm dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100"
                />
              </div>
              <button type="submit" className="rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700">
                Save Profile
              </button>
            </form>
          ) : null}
        </>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Listing"
        description="Listings with existing orders will be archived to preserve order history. Continue?"
        confirmLabel="Delete"
        destructive
        onConfirm={handleDeleteListing}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}

export default function SellerDashboardPage() {
  return (
    <ProtectedRoute requireApprovedSeller skeleton={<SellerDashboardSkeleton includeHeader />}>
      <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"><SellerDashboardSkeleton includeHeader /></div>}>
        <SellerDashboardContent />
      </Suspense>
    </ProtectedRoute>
  );
}
