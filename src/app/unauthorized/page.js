import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';

export default function UnauthorizedPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center space-y-4">
      <ShieldAlert className="mx-auto h-12 w-12 text-rose-600" />
      <h1 className="text-3xl font-bold text-stone-900 dark:text-stone-100">Unauthorized Access</h1>
      <p className="text-sm text-stone-600 dark:text-stone-400">
        You do not have permission to view this page. Approved seller or admin access may be required.
      </p>
      <div className="pt-2 flex justify-center gap-3">
        <Link href="/" className="rounded-xl bg-orange-600 hover:bg-orange-700 px-5 py-2.5 text-sm font-semibold text-white">
          Go Home
        </Link>
        <Link href="/dashboard/user" className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 px-5 py-2.5 text-sm font-semibold text-stone-700 dark:text-stone-300">
          Buyer Dashboard
        </Link>
      </div>
    </div>
  );
}
