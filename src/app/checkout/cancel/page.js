import Link from 'next/link';
import { AlertCircle } from 'lucide-react';

export default function CheckoutCancelPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-8 text-center space-y-4">
        <AlertCircle className="mx-auto h-12 w-12 text-amber-600" />
        <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-100">Checkout Cancelled</h1>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          Your payment was not completed. You can retry payment from your orders dashboard or continue browsing.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link href="/dashboard/user?tab=orders" className="rounded-xl bg-orange-600 hover:bg-orange-700 px-5 py-2.5 text-sm font-semibold text-white">
            My Orders
          </Link>
          <Link href="/listings" className="rounded-xl border border-stone-200 dark:border-stone-800 px-5 py-2.5 text-sm font-semibold text-stone-700 dark:text-stone-300">
            Browse Listings
          </Link>
        </div>
      </div>
    </div>
  );
}
