'use client';

import {
  CheckCircle2,
  Clock,
  PackageCheck,
  RotateCcw,
  Truck,
  XCircle,
} from 'lucide-react';

const LIFECYCLE_STEPS = [
  { key: 'pending', label: 'Pending', icon: Clock },
  { key: 'confirmed', label: 'Confirmed', icon: PackageCheck },
  { key: 'shipped', label: 'Shipped', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: CheckCircle2 },
];

const PAYMENT_BADGE_STYLES = {
  paid: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300',
  unpaid: 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300',
  failed: 'border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300',
  refunded: 'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900/60 dark:bg-sky-950/40 dark:text-sky-300',
};

/**
 * Visual order progress stepper displaying order lifecycle separately from payment status.
 * Supports pending, confirmed, shipped, delivered, and terminal cancelled/refunded states.
 */
export default function OrderTimeline({ status = 'pending', paymentStatus = 'unpaid', compact = false }) {
  const normalizedStatus = String(status || 'pending').toLowerCase();
  const normalizedPayment = String(paymentStatus || 'unpaid').toLowerCase();
  const isCancelled = normalizedStatus === 'cancelled';
  const isRefunded = normalizedStatus === 'refunded';
  const isTerminal = isCancelled || isRefunded;

  const activeIndex = LIFECYCLE_STEPS.findIndex((s) => s.key === normalizedStatus);
  const completedUpTo = isTerminal
    ? normalizedPayment === 'paid' || normalizedPayment === 'refunded'
      ? 1
      : 0
    : activeIndex;

  const paymentClass =
    PAYMENT_BADGE_STYLES[normalizedPayment] ||
    'border-stone-200 bg-stone-100 text-stone-700 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-300';

  return (
    <div className={`rounded-xl border border-stone-200/80 bg-stone-50/70 dark:border-stone-800 dark:bg-stone-950/60 ${compact ? 'p-3' : 'p-3.5'} space-y-2.5`}>
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="font-semibold text-stone-700 dark:text-stone-300">
          Order Progress:{' '}
          <span className="capitalize text-stone-900 dark:text-stone-100">{normalizedStatus}</span>
        </span>
        <span className={`inline-flex items-center rounded-full border px-2 py-0.5 font-semibold capitalize ${paymentClass}`}>
          Payment: {normalizedPayment}
        </span>
      </div>

      {isTerminal ? (
        <div
          role="status"
          className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-xs font-medium ${
            isRefunded
              ? 'border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-900/60 dark:bg-sky-950/40 dark:text-sky-300'
              : 'border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300'
          }`}
        >
          {isRefunded ? (
            <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          ) : (
            <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          )}
          <span>
            {isRefunded
              ? 'This order has been refunded and is closed.'
              : 'This order was cancelled before completion.'}
          </span>
        </div>
      ) : null}

      <ol
        aria-label="Order progress timeline"
        className="grid grid-cols-4 gap-1.5 sm:gap-2"
      >
        {LIFECYCLE_STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isReached = !isTerminal && idx <= completedUpTo;
          const isCurrent = !isTerminal && idx === completedUpTo;
          const wasPassedBeforeTerminal = isTerminal && idx < completedUpTo;

          return (
            <li key={step.key} className="flex flex-col items-center text-center gap-1">
              <div className="flex w-full items-center">
                <span
                  className={`h-0.5 flex-1 ${
                    idx === 0
                      ? 'bg-transparent'
                      : isReached || wasPassedBeforeTerminal
                        ? 'bg-orange-500 dark:bg-orange-400'
                        : 'bg-stone-200 dark:bg-stone-700'
                  }`}
                />
                <span
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isReached
                      ? 'border-orange-600 bg-orange-600 text-white dark:border-orange-500 dark:bg-orange-500'
                      : wasPassedBeforeTerminal
                        ? 'border-stone-400 bg-stone-200 text-stone-600 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-300'
                        : 'border-stone-300 bg-white text-stone-400 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-500'
                  }`}
                >
                  <Icon className="h-3 w-3" aria-hidden="true" />
                </span>
                <span
                  className={`h-0.5 flex-1 ${
                    idx === LIFECYCLE_STEPS.length - 1
                      ? 'bg-transparent'
                      : !isTerminal && idx < completedUpTo
                        ? 'bg-orange-500 dark:bg-orange-400'
                        : 'bg-stone-200 dark:bg-stone-700'
                  }`}
                />
              </div>
              <span
                className={`text-[10px] leading-tight ${
                  isCurrent
                    ? 'font-bold text-orange-700 dark:text-orange-400'
                    : isReached
                      ? 'font-medium text-stone-800 dark:text-stone-200'
                      : 'text-stone-400 dark:text-stone-500'
                }`}
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
