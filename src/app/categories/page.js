'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Layers } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { EmptyState, ErrorState } from '@/components/ui/States';

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await apiFetch('/api/categories', { auth: false });
      setCategories(res.data?.categories || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    Promise.resolve().then(() => load());
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">All Categories</h1>
        <p className="mt-1 text-sm text-zinc-600">Explore verified listings by category.</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-32 rounded-2xl bg-zinc-200 animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={error} onRetry={load} />
      ) : categories.length === 0 ? (
        <EmptyState title="No categories yet" description="Categories will appear once added by an admin." />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <Link
              key={cat._id}
              href={`/listings?categoryId=${cat._id}`}
              className="group rounded-2xl border border-[#e5e0d8] bg-white p-6 hover:border-[#0f3d3e] transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#faf8f5] text-[#0f3d3e] group-hover:bg-[#0f3d3e] group-hover:text-white transition-colors">
                  <Layers className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-semibold text-zinc-900">{cat.name}</h2>
              </div>
              <p className="mt-3 text-sm text-zinc-600">
                {cat.description || 'Browse approved pre-owned listings in this category.'}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
