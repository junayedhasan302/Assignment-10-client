import Link from 'next/link';
import { AlertCircle } from 'lucide-react';

export default function CheckoutCancelPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <div className="rounded-2xl border border-[#e5e0d8] bg-white p-8 text-center space-y-4">
        <AlertCircle className="mx-auto h-12 w-12 text-amber-600" />
        <h1 className="text-2xl font-bold text-zinc-900">Checkout Cancelled</h1>
        <p className="text-sm text-zinc-600">
          Your payment was not completed. You can retry payment from your orders dashboard or continue browsing.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link href="/dashboard/user?tab=orders" className="rounded-xl bg-[#0f3d3e] px-5 py-2.5 text-sm font-semibold text-white">
            My Orders
          </Link>
          <Link href="/listings" className="rounded-xl border border-[#e5e0d8] px-5 py-2.5 text-sm font-semibold text-zinc-700">
            Browse Listings
          </Link>
        </div>
      </div>
    </div>
  );
}
