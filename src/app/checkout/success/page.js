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
      <div className="rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-8 text-center space-y-5 shadow-sm">
        {status === 'verifying' ? (
          <>
            <Loader2 className="mx-auto h-12 w-12 animate-spin text-orange-600 dark:text-orange-400" />
            <h1 className="text-xl font-bold text-stone-900 dark:text-stone-100">Verifying Payment...</h1>
            <p className="text-sm text-stone-600 dark:text-stone-400">{message}</p>
          </>
        ) : status === 'confirmed' ? (
          <>
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
            <h1 className="text-2xl font-bold text-stone-900 dark:text-stone-100">Order Confirmed</h1>
            <p className="text-sm text-stone-600 dark:text-stone-400">{message}</p>
            {order ? (
              <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-[#fffbf7] dark:bg-stone-950 p-4 text-left text-xs space-y-1.5">
                <p><span className="font-semibold">Item:</span> {order.listingTitle}</p>
                <p><span className="font-semibold">Amount:</span> {formatPrice(order.amount)}</p>
                <p><span className="font-semibold">Order Status:</span> {order.status}</p>
                <p><span className="font-semibold">Payment Status:</span> {order.paymentStatus}</p>
              </div>
            ) : null}
            <div className="flex justify-center gap-3 pt-2">
              <Link href="/dashboard/user?tab=orders" className="rounded-xl bg-orange-600 hover:bg-orange-700 px-5 py-2.5 text-sm font-semibold text-white">
                View My Orders
              </Link>
              <Link href="/listings" className="rounded-xl border border-stone-200 dark:border-stone-800 px-5 py-2.5 text-sm font-semibold text-stone-700 dark:text-stone-300">
                Continue Browsing
              </Link>
            </div>
          </>
        ) : (
          <>
            <XCircle className="mx-auto h-12 w-12 text-rose-600" />
            <h1 className="text-xl font-bold text-stone-900 dark:text-stone-100">Verification Incomplete</h1>
            <p className="text-sm text-rose-700">{message}</p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={verifyPayment}
                className="rounded-xl bg-orange-600 hover:bg-orange-700 px-5 py-2.5 text-sm font-semibold text-white"
              >
                Retry Verification
              </button>
              <Link href="/dashboard/user?tab=orders" className="rounded-xl border border-stone-200 dark:border-stone-800 px-5 py-2.5 text-sm font-semibold text-stone-700 dark:text-stone-300">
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
        <div className="mx-auto max-w-lg px-4 py-16 text-center text-sm text-stone-500 dark:text-stone-400">
          Loading verification...
        </div>
      }
    >
      <CheckoutSuccessContent />
    </Suspense>
  );
}
