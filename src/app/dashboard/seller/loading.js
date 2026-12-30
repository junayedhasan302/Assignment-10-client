import { SellerDashboardSkeleton } from '@/components/ui/Skeletons';

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <SellerDashboardSkeleton includeHeader />
    </div>
  );
}
