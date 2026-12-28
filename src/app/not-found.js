import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center space-y-4">
      <p className="text-sm font-bold uppercase tracking-widest text-amber-600">404</p>
      <h1 className="text-3xl font-bold text-zinc-900">Page Not Found</h1>
      <p className="text-sm text-zinc-600">
        The marketplace page you are looking for does not exist or may have been moved.
      </p>
      <div className="pt-2">
        <Link href="/" className="inline-block rounded-xl bg-[#0f3d3e] px-6 py-3 text-sm font-semibold text-white">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
