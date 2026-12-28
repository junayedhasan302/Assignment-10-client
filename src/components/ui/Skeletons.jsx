export function ListingCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#e5e0d8] bg-white animate-pulse">
      <div className="aspect-[4/3] w-full bg-zinc-200" />
      <div className="p-4 space-y-3">
        <div className="h-4 w-3/4 rounded bg-zinc-200" />
        <div className="h-3 w-1/2 rounded bg-zinc-200" />
        <div className="flex justify-between items-center pt-2">
          <div className="h-5 w-1/3 rounded bg-zinc-200" />
          <div className="h-6 w-16 rounded-full bg-zinc-200" />
        </div>
      </div>
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 rounded-2xl border border-[#e5e0d8] bg-white p-5">
            <div className="h-3 w-1/2 rounded bg-zinc-200 mb-4" />
            <div className="h-7 w-1/3 rounded bg-zinc-200" />
          </div>
        ))}
      </div>
      <div className="h-64 rounded-2xl border border-[#e5e0d8] bg-white" />
    </div>
  );
}
