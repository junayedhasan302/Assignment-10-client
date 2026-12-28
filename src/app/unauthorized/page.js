import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';

export default function UnauthorizedPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center space-y-4">
      <ShieldAlert className="mx-auto h-12 w-12 text-rose-600" />
      <h1 className="text-3xl font-bold text-zinc-900">Unauthorized Access</h1>
      <p className="text-sm text-zinc-600">
        You do not have permission to view this page. Approved seller or admin access may be required.
      </p>
      <div className="pt-2 flex justify-center gap-3">
        <Link href="/" className="rounded-xl bg-[#0f3d3e] px-5 py-2.5 text-sm font-semibold text-white">
          Go Home
        </Link>
        <Link href="/dashboard/user" className="rounded-xl border border-[#e5e0d8] bg-white px-5 py-2.5 text-sm font-semibold text-zinc-700">
          Buyer Dashboard
        </Link>
      </div>
    </div>
  );
}
