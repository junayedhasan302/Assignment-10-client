'use client';

import { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { formatPrice } from '@/lib/config';
import { useAuth } from '@/components/auth/AuthProvider';

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const { loading: authLoading, isAuthenticated } = useAuth();

  const [status, setStatus] = useState('verifying');
  const [message, setMessage] = useState('Verifying your payment directly with Stripe...');
  const [order, setOrder] = useState(null);

  const verifyPayment = useCallback(async () => {
    if (!sessionId) {
      setStatus('error');
      setMessage('Missing Stripe checkout session ID.');
      return;
    }

    setStatus('verifying');
    setMessage('Verifying your payment directly with Stripe...');

    try {
      const res = await apiFetch('/api/payments/checkout-verify', {
        method: 'POST',
        body: { sessionId },
      });
      setStatus('confirmed');
      setOrder(res.data?.order || null);
      setMessage(res.message || 'Payment verified and order confirmed.');
    } catch (err) {
      setStatus('error');
      setMessage(err.message || 'Unable to verify payment.');
    }
  }, [sessionId]);

  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      Promise.resolve().then(() => verifyPayment());
    } else if (!authLoading && !isAuthenticated) {
      Promise.resolve().then(() => {
        setStatus('error');
        setMessage('Please sign in to verify your payment.');
      });
    }
  }, [authLoading, isAuthenticated, verifyPayment]);

  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <div className="rounded-2xl border border-[#e5e0d8] bg-white p-8 text-center space-y-5 shadow-sm">
        {status === 'verifying' ? (
          <>
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-[#0f3d3e]" />
            <h1 className="text-xl font-bold text-zinc-900">Verifying Payment...</h1>
            <p className="text-sm text-zinc-600">{message}</p>
          </>
        ) : status === 'confirmed' ? (
          <>
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
            <h1 className="text-2xl font-bold text-zinc-900">Order Confirmed</h1>
            <p className="text-sm text-zinc-600">{message}</p>
            {order ? (
              <div className="rounded-xl border border-[#e5e0d8] bg-[#faf8f5] p-4 text-left text-xs space-y-1.5">
                <p><span className="font-semibold">Item:</span> {order.listingTitle}</p>
                <p><span className="font-semibold">Amount:</span> {formatPrice(order.amount)}</p>
                <p><span className="font-semibold">Order Status:</span> {order.status}</p>
                <p><span className="font-semibold">Payment Status:</span> {order.paymentStatus}</p>
              </div>
            ) : null}
            <div className="flex justify-center gap-3 pt-2">
              <Link href="/dashboard/user?tab=orders" className="rounded-xl bg-[#0f3d3e] px-5 py-2.5 text-sm font-semibold text-white">
                View My Orders
              </Link>
              <Link href="/listings" className="rounded-xl border border-[#e5e0d8] px-5 py-2.5 text-sm font-semibold text-zinc-700">
                Continue Browsing
              </Link>
            </div>
          </>
        ) : (
          <>
            <XCircle className="mx-auto h-12 w-12 text-rose-600" />
            <h1 className="text-xl font-bold text-zinc-900">Verification Incomplete</h1>
            <p className="text-sm text-rose-700">{message}</p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={verifyPayment}
                className="rounded-xl bg-[#0f3d3e] px-5 py-2.5 text-sm font-semibold text-white"
              >
                Retry Verification
              </button>
              <Link href="/dashboard/user?tab=orders" className="rounded-xl border border-[#e5e0d8] px-5 py-2.5 text-sm font-semibold text-zinc-700">
                My Orders
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-lg px-4 py-16 text-center text-sm text-zinc-500">
          Loading verification...
        </div>
      }
    >
      <CheckoutSuccessContent />
    </Suspense>
  );
}
