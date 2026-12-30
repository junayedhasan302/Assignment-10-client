'use client';

export function Skeleton({ className = '' }) {
  return <div aria-hidden="true" className={`kb-skeleton ${className}`} />;
}

export function SkeletonRegion({ label = 'Loading content...', className = '', children }) {
  return (
    <div role="status" aria-busy="true" aria-label={label} className={className}>
      {children}
      <span className="sr-only">{label}</span>
    </div>
  );
}

export function ListingCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Skeleton className="h-full w-full rounded-none" />
        <Skeleton className="absolute top-3 left-3 h-5 w-16 rounded-full" />
        <Skeleton className="absolute top-3 right-3 h-8 w-8 rounded-full" />
      </div>
      <div className="flex flex-1 flex-col justify-between p-4">
        <div className="space-y-2.5">
          <Skeleton className="h-5 w-4/5 rounded-md" />
          <div className="flex items-center gap-3">
            <Skeleton className="h-3.5 w-24 rounded" />
            <Skeleton className="h-3.5 w-12 rounded" />
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 dark:border-stone-800">
          <Skeleton className="h-5 w-24 rounded-md" />
          <Skeleton className="h-3.5 w-20 rounded" />
        </div>
      </div>
    </div>
  );
}

export function ListingGridSkeleton({ count = 8, className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6' }) {
  return (
    <SkeletonRegion label="Loading listings..." className={className}>
      {Array.from({ length: count }).map((_, i) => (
        <ListingCardSkeleton key={i} />
      ))}
    </SkeletonRegion>
  );
}

export function CategoryCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="rounded-2xl border border-stone-200 bg-white p-4 dark:border-stone-800 dark:bg-stone-900"
    >
      <Skeleton className="h-10 w-10 rounded-xl" />
      <Skeleton className="mt-3 h-4 w-3/4 rounded" />
      <Skeleton className="mt-2 h-3 w-full rounded" />
    </div>
  );
}

export function CategoryGridCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900"
    >
      <div className="flex items-center gap-3">
        <Skeleton className="h-11 w-11 shrink-0 rounded-xl" />
        <Skeleton className="h-5 w-2/3 rounded-md" />
      </div>
      <div className="mt-4 space-y-2">
        <Skeleton className="h-3.5 w-full rounded" />
        <Skeleton className="h-3.5 w-4/5 rounded" />
      </div>
    </div>
  );
}

export function HomePageSkeleton() {
  return (
    <SkeletonRegion label="Loading homepage..." className="space-y-20 pb-20">
      {/* Hero section skeleton */}
      <section className="border-b border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 space-y-6">
              <Skeleton className="h-6 w-56 rounded-full" />
              <div className="space-y-3">
                <Skeleton className="h-10 w-full rounded-xl" />
                <Skeleton className="h-10 w-4/5 rounded-xl" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-full rounded" />
                <Skeleton className="h-4 w-5/6 rounded" />
                <Skeleton className="h-4 w-2/3 rounded" />
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <Skeleton className="h-12 w-44 rounded-xl" />
                <Skeleton className="h-12 w-36 rounded-xl" />
              </div>
              <div className="flex flex-wrap gap-5 pt-2">
                <Skeleton className="h-4 w-28 rounded" />
                <Skeleton className="h-4 w-28 rounded" />
                <Skeleton className="h-4 w-28 rounded" />
              </div>
            </div>
            <div className="lg:col-span-7">
              <Skeleton className="aspect-[16/10] w-full rounded-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Recently listed products */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <Skeleton className="h-3 w-28 rounded" />
            <Skeleton className="h-7 w-72 rounded-lg" />
          </div>
          <Skeleton className="h-4 w-24 rounded" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <ListingCardSkeleton key={i} />
          ))}
        </div>
      </section>

      {/* Popular categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div className="space-y-2">
            <Skeleton className="h-7 w-52 rounded-lg" />
            <Skeleton className="h-4 w-72 rounded" />
          </div>
          <Skeleton className="h-4 w-28 rounded" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <CategoryCardSkeleton key={i} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-stone-200 bg-white p-8 sm:p-12 dark:border-stone-800 dark:bg-stone-900">
          <Skeleton className="h-7 w-60 rounded-lg" />
          <Skeleton className="mt-2.5 h-4 w-80 max-w-full rounded" />
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-stone-200 bg-[#fffbf7] p-6 space-y-3 dark:border-stone-800 dark:bg-stone-950"
              >
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-5 w-36 rounded" />
                <Skeleton className="h-3.5 w-full rounded" />
                <Skeleton className="h-3.5 w-4/5 rounded" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </SkeletonRegion>
  );
}

export function BrowseListingsPageSkeleton() {
  return (
    <SkeletonRegion label="Loading listings page..." className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-2">
        <Skeleton className="h-9 w-56 rounded-lg" />
        <Skeleton className="h-4 w-80 max-w-full rounded" />
      </div>

      {/* Filters toolbar */}
      <div className="mb-8 rounded-2xl border border-stone-200 bg-white p-5 space-y-4 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex items-center justify-between gap-3">
          <Skeleton className="h-4 w-36 rounded" />
          <Skeleton className="h-4 w-28 rounded" />
        </div>
        <div className="flex flex-col sm:flex-row gap-2.5">
          <Skeleton className="h-10 flex-1 rounded-xl" />
          <Skeleton className="h-10 w-full sm:w-28 rounded-xl" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[1, 2, 3, 4, 5, 6, 7].map((i) => (
            <Skeleton key={i} className="h-10 w-full rounded-xl" />
          ))}
          <Skeleton className="h-10 w-full rounded-xl" />
        </div>
      </div>

      <Skeleton className="mb-4 h-3.5 w-48 rounded" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <ListingCardSkeleton key={i} />
        ))}
      </div>
    </SkeletonRegion>
  );
}

export function ListingDetailsSkeleton() {
  return (
    <SkeletonRegion
      label="Loading listing details..."
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-12"
    >
      <Skeleton className="h-5 w-36 rounded-md" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: gallery + thumbnails + description */}
        <div className="lg:col-span-7 space-y-6">
          <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
          <div className="flex gap-2.5 overflow-hidden">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-16 w-20 shrink-0 rounded-xl" />
            ))}
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-6 space-y-3 dark:border-stone-800 dark:bg-stone-900">
            <Skeleton className="h-6 w-44 rounded-md" />
            <Skeleton className="h-4 w-full rounded" />
            <Skeleton className="h-4 w-full rounded" />
            <Skeleton className="h-4 w-5/6 rounded" />
            <Skeleton className="h-4 w-2/3 rounded" />
          </div>
        </div>

        {/* Right: title, price, badges, seller, purchase form */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-stone-200 bg-white p-6 space-y-5 dark:border-stone-800 dark:bg-stone-900">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 space-y-2">
                <Skeleton className="h-3.5 w-24 rounded" />
                <Skeleton className="h-7 w-full rounded-md" />
                <Skeleton className="h-7 w-3/5 rounded-md" />
              </div>
              <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
            </div>

            <Skeleton className="h-9 w-36 rounded-lg" />

            <div className="flex flex-wrap gap-2.5">
              <Skeleton className="h-6 w-28 rounded-full" />
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-6 w-20 rounded-full" />
            </div>

            <div className="rounded-xl border border-stone-200 bg-[#fffbf7] p-4 flex items-center gap-3 dark:border-stone-800 dark:bg-stone-950">
              <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-40 rounded" />
                <Skeleton className="h-3 w-52 max-w-full rounded" />
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-stone-100 dark:border-stone-800">
              <Skeleton className="h-3.5 w-28 rounded" />
              <Skeleton className="h-10 w-full rounded-xl" />
              <Skeleton className="h-11 w-full rounded-xl" />
              <Skeleton className="mx-auto h-3.5 w-56 rounded" />
            </div>
          </div>
        </div>
      </div>

      {/* Reviews section */}
      <section className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4 dark:border-stone-800 dark:bg-stone-900">
        <Skeleton className="h-6 w-40 rounded-md" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="rounded-xl border border-stone-200 bg-[#fffbf7] p-4 space-y-2.5 dark:border-stone-800 dark:bg-stone-950"
            >
              <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-28 rounded" />
                <Skeleton className="h-4 w-12 rounded" />
              </div>
              <Skeleton className="h-3.5 w-full rounded" />
              <Skeleton className="h-3.5 w-3/4 rounded" />
              <Skeleton className="h-3 w-24 rounded" />
            </div>
          ))}
        </div>
      </section>
    </SkeletonRegion>
  );
}

export function CategoriesPageSkeleton() {
  return (
    <SkeletonRegion
      label="Loading categories..."
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8"
    >
      <div className="space-y-2">
        <Skeleton className="h-9 w-48 rounded-lg" />
        <Skeleton className="h-4 w-64 rounded" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <CategoryGridCardSkeleton key={i} />
        ))}
      </div>
    </SkeletonRegion>
  );
}

export function CategoryDetailSkeleton() {
  return (
    <SkeletonRegion
      label="Loading category listings..."
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8"
    >
      <Skeleton className="h-5 w-32 rounded" />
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
  );
}

export function AuthFormSkeleton() {
  return (
    <SkeletonRegion label="Loading sign in form..." className="mx-auto flex max-w-md flex-col px-4 py-14">
      <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm dark:border-stone-800 dark:bg-stone-900">
        <div className="mb-6 space-y-3">
          <Skeleton className="h-8 w-36 rounded-lg" />
          <div className="space-y-2">
            <Skeleton className="h-6 w-52 rounded-md" />
            <Skeleton className="h-3.5 w-64 max-w-full rounded" />
          </div>
        </div>
        <Skeleton className="h-11 w-full rounded-xl" />
        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
          <Skeleton className="h-3 w-6 rounded" />
          <div className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
        </div>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Skeleton className="h-3.5 w-12 rounded" />
            <Skeleton className="h-10 w-full rounded-xl" />
          </div>
          <div className="space-y-1.5">
            <Skeleton className="h-3.5 w-20 rounded" />
            <Skeleton className="h-10 w-full rounded-xl" />
          </div>
          <Skeleton className="h-11 w-full rounded-xl" />
        </div>
        <Skeleton className="mx-auto mt-6 h-3.5 w-48 rounded" />
      </div>
    </SkeletonRegion>
  );
}

export function RegisterFormSkeleton() {
  return (
    <SkeletonRegion label="Loading registration form..." className="mx-auto max-w-lg px-4 py-12">
      <div className="rounded-2xl border border-stone-200 bg-white p-8 shadow-sm dark:border-stone-800 dark:bg-stone-900">
        <div className="mb-5 space-y-3">
          <Skeleton className="h-8 w-36 rounded-lg" />
          <div className="space-y-2">
            <Skeleton className="h-7 w-52 rounded-md" />
            <Skeleton className="h-3.5 w-72 max-w-full rounded" />
          </div>
        </div>
        <Skeleton className="h-11 w-full rounded-xl" />
        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
          <Skeleton className="h-3 w-6 rounded" />
          <div className="h-px flex-1 bg-stone-200 dark:bg-stone-800" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Skeleton className="h-10 w-full rounded-xl" />
          <Skeleton className="h-10 w-full rounded-xl" />
        </div>
        <div className="mt-5 space-y-4">
          <div className="flex items-center gap-4">
            <Skeleton className="h-14 w-14 shrink-0 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-32 rounded" />
              <Skeleton className="h-3 w-48 max-w-full rounded" />
            </div>
          </div>
          {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-1.5">
              <Skeleton className="h-3.5 w-24 rounded" />
              <Skeleton className="h-10 w-full rounded-xl" />
            </div>
          ))}
          <Skeleton className="h-11 w-full rounded-xl" />
        </div>
        <Skeleton className="mx-auto mt-6 h-3.5 w-44 rounded" />
      </div>
    </SkeletonRegion>
  );
}

export function BecomeSellerSkeleton() {
  return (
    <SkeletonRegion label="Loading seller application..." className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-stone-200 bg-white p-8 space-y-6 dark:border-stone-800 dark:bg-stone-900">
        <div className="flex items-center gap-3">
          <Skeleton className="h-12 w-12 shrink-0 rounded-xl" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-7 w-64 max-w-full rounded-md" />
            <Skeleton className="h-3.5 w-80 max-w-full rounded" />
          </div>
        </div>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Skeleton className="h-3.5 w-28 rounded" />
            <Skeleton className="h-10 w-full rounded-xl" />
          </div>
          <div className="space-y-1.5">
            <Skeleton className="h-3.5 w-36 rounded" />
            <Skeleton className="h-24 w-full rounded-xl" />
          </div>
          <div className="space-y-1.5">
            <Skeleton className="h-3.5 w-48 rounded" />
            <Skeleton className="h-10 w-full rounded-xl" />
          </div>
          <Skeleton className="h-11 w-48 rounded-xl" />
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function CheckoutStatusSkeleton() {
  return (
    <SkeletonRegion label="Loading checkout status..." className="mx-auto max-w-lg px-4 py-16">
      <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center space-y-5 shadow-sm dark:border-stone-800 dark:bg-stone-900">
        <Skeleton className="mx-auto h-12 w-12 rounded-full" />
        <Skeleton className="mx-auto h-7 w-48 rounded-md" />
        <Skeleton className="mx-auto h-4 w-64 max-w-full rounded" />
        <div className="rounded-xl border border-stone-200 bg-[#fffbf7] p-4 space-y-3 dark:border-stone-800 dark:bg-stone-950">
          <div className="flex items-center gap-3 pb-2.5 border-b border-stone-200 dark:border-stone-800">
            <Skeleton className="h-16 w-16 shrink-0 rounded-lg" />
            <div className="flex-1 space-y-2 text-left">
              <Skeleton className="h-4 w-3/4 rounded" />
              <Skeleton className="h-4 w-24 rounded" />
            </div>
          </div>
          <div className="space-y-2">
            <Skeleton className="h-3.5 w-full rounded" />
            <Skeleton className="h-3.5 w-4/5 rounded" />
            <Skeleton className="h-3.5 w-3/5 rounded" />
          </div>
        </div>
        <div className="flex justify-center gap-3 pt-2">
          <Skeleton className="h-10 w-32 rounded-xl" />
          <Skeleton className="h-10 w-36 rounded-xl" />
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function AssistantPageSkeleton() {
  return (
    <SkeletonRegion
      label="Loading AI assistant..."
      className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-6"
    >
      <div className="space-y-2">
        <Skeleton className="h-9 w-64 rounded-lg" />
        <Skeleton className="h-4 w-96 max-w-full rounded" />
      </div>
      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
        <div className="flex items-center gap-3 border-b border-stone-200 px-5 py-4 dark:border-stone-800">
          <Skeleton className="h-9 w-9 rounded-xl" />
          <div className="space-y-1.5">
            <Skeleton className="h-4 w-44 rounded" />
            <Skeleton className="h-3 w-56 max-w-full rounded" />
          </div>
        </div>
        <div className="space-y-4 bg-[#fffbf7] p-5 dark:bg-stone-950/60">
          <Skeleton className="h-20 w-4/5 rounded-2xl" />
          <div className="flex justify-end">
            <Skeleton className="h-11 w-2/5 rounded-2xl" />
          </div>
          <Skeleton className="h-24 w-3/4 rounded-2xl" />
        </div>
        <div className="border-t border-stone-200 p-4 space-y-3 dark:border-stone-800">
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-7 w-40 rounded-full" />
            ))}
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-10 flex-1 rounded-xl" />
            <Skeleton className="h-10 w-24 rounded-xl" />
          </div>
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function UserDashboardSkeleton({ includeHeader = false }) {
  return (
    <SkeletonRegion label="Loading buyer dashboard..." className="space-y-6">
      {includeHeader ? (
        <>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <Skeleton className="h-8 w-48 rounded-lg" />
              <Skeleton className="h-4 w-72 max-w-full rounded" />
            </div>
            <Skeleton className="h-10 w-36 rounded-xl" />
          </div>
          <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-3 dark:border-stone-800">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-9 w-28 rounded-xl" />
            ))}
          </div>
        </>
      ) : null}

      {/* 3 Buyer KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-2xl border border-stone-200 bg-white p-5 space-y-3 dark:border-stone-800 dark:bg-stone-900"
          >
            <Skeleton className="h-3.5 w-24 rounded" />
            <Skeleton className="h-8 w-28 rounded-md" />
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4 dark:border-stone-800 dark:bg-stone-900">
        <Skeleton className="h-5 w-36 rounded" />
        <div className="space-y-2.5">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-100 bg-[#fffbf7] p-3.5 dark:border-stone-800 dark:bg-stone-950"
            >
              <div className="space-y-1.5">
                <Skeleton className="h-4 w-48 rounded" />
                <Skeleton className="h-3 w-28 rounded" />
              </div>
              <div className="flex items-center gap-3">
                <Skeleton className="h-4 w-20 rounded" />
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent reviews */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 space-y-3 dark:border-stone-800 dark:bg-stone-900">
        <Skeleton className="h-5 w-36 rounded" />
        <div className="space-y-2.5">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="flex items-center justify-between gap-3 rounded-xl border border-stone-100 bg-[#fffbf7] p-3.5 dark:border-stone-800 dark:bg-stone-950"
            >
              <Skeleton className="h-4 w-2/3 rounded" />
              <Skeleton className="h-4 w-10 rounded" />
            </div>
          ))}
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function SellerDashboardSkeleton({ includeHeader = false }) {
  return (
    <SkeletonRegion label="Loading seller dashboard..." className="space-y-6">
      {includeHeader ? (
        <>
          <div className="space-y-2">
            <Skeleton className="h-8 w-48 rounded-lg" />
            <Skeleton className="h-4 w-80 max-w-full rounded" />
          </div>
          <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-3 dark:border-stone-800">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-9 w-28 rounded-xl" />
            ))}
          </div>
        </>
      ) : null}

      {/* 4 Seller KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="rounded-2xl border border-stone-200 bg-white p-5 space-y-2.5 dark:border-stone-800 dark:bg-stone-900"
          >
            <Skeleton className="h-3.5 w-28 rounded" />
            <Skeleton className="h-8 w-20 rounded-md" />
            <Skeleton className="h-3 w-36 rounded" />
          </div>
        ))}
      </div>

      {/* Charts + Recent orders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4 dark:border-stone-800 dark:bg-stone-900">
          <Skeleton className="h-5 w-56 rounded" />
          <div className="space-y-3 pt-1">
            {['w-full', 'w-4/5', 'w-3/5', 'w-2/5'].map((w, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex justify-between">
                  <Skeleton className="h-3 w-24 rounded" />
                  <Skeleton className="h-3 w-20 rounded" />
                </div>
                <Skeleton className={`h-2.5 ${w} rounded-full`} />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4 dark:border-stone-800 dark:bg-stone-900">
          <Skeleton className="h-5 w-36 rounded" />
          <div className="space-y-2.5">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-3 rounded-xl bg-[#fffbf7] px-4 py-3 dark:bg-stone-950"
              >
                <div className="space-y-1.5">
                  <Skeleton className="h-4 w-44 rounded" />
                  <Skeleton className="h-3 w-28 rounded" />
                </div>
                <Skeleton className="h-4 w-20 rounded" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function AdminDashboardSkeleton({ includeHeader = false }) {
  return (
    <SkeletonRegion label="Loading admin dashboard..." className="space-y-6">
      {includeHeader ? (
        <>
          <div className="space-y-2">
            <Skeleton className="h-8 w-56 rounded-lg" />
            <Skeleton className="h-4 w-96 max-w-full rounded" />
          </div>
          <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-3 dark:border-stone-800">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <Skeleton key={i} className="h-9 w-24 rounded-xl" />
            ))}
          </div>
        </>
      ) : null}

      {/* 6 Admin KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="rounded-2xl border border-stone-200 bg-white p-4 space-y-2.5 dark:border-stone-800 dark:bg-stone-900"
          >
            <Skeleton className="h-3 w-20 rounded" />
            <Skeleton className="h-7 w-14 rounded-md" />
          </div>
        ))}
      </div>

      {/* Analytics bars */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[1, 2].map((card) => (
          <div
            key={card}
            className="rounded-2xl border border-stone-200 bg-white p-6 space-y-4 dark:border-stone-800 dark:bg-stone-900"
          >
            <Skeleton className="h-5 w-48 rounded" />
            <div className="space-y-3 pt-1">
              {['w-full', 'w-3/4', 'w-2/3', 'w-1/2'].map((w, i) => (
                <div key={i} className="space-y-1.5">
                  <div className="flex justify-between">
                    <Skeleton className="h-3 w-28 rounded" />
                    <Skeleton className="h-3 w-20 rounded" />
                  </div>
                  <Skeleton className={`h-2.5 ${w} rounded-full`} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Moderation queue preview */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 space-y-3 dark:border-stone-800 dark:bg-stone-900">
        <Skeleton className="h-5 w-44 rounded" />
        <div className="space-y-2.5">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-100 bg-[#fffbf7] p-4 dark:border-stone-800 dark:bg-stone-950"
            >
              <div className="space-y-1.5">
                <Skeleton className="h-4 w-52 rounded" />
                <Skeleton className="h-3 w-36 rounded" />
              </div>
              <div className="flex gap-2">
                <Skeleton className="h-8 w-20 rounded-lg" />
                <Skeleton className="h-8 w-16 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function DashboardSkeleton() {
  return <UserDashboardSkeleton />;
}
