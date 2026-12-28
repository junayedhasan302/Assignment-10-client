import { AlertCircle, Inbox } from 'lucide-react';

export function EmptyState({ title = 'Nothing here yet', description = '', action = null }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-white/70 px-6 py-12 text-center dark:border-stone-700 dark:bg-stone-900/60">
      <div className="rounded-full bg-orange-50 p-3 text-orange-600 dark:bg-orange-950/50 dark:text-orange-400">
        <Inbox className="h-6 w-6" />
      </div>
      <h3 className="mt-4 font-heading text-base font-bold text-stone-900 dark:text-stone-100">{title}</h3>
      {description ? <p className="mt-1 max-w-md text-sm text-stone-600 dark:text-stone-400">{description}</p> : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function ErrorState({ message = 'Unable to load data.', onRetry = null }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50/70 px-6 py-10 text-center dark:border-red-900/60 dark:bg-red-950/30">
      <div className="rounded-full bg-red-100 p-3 text-red-600 dark:bg-red-900/50 dark:text-red-400">
        <AlertCircle className="h-6 w-6" />
      </div>
      <h3 className="mt-3 font-heading text-base font-bold text-red-950 dark:text-red-200">Something went wrong</h3>
      <p className="mt-1 max-w-md text-sm text-red-700 dark:text-red-300">{message}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
        >
          Try Again
        </button>
      ) : null}
    </div>
  );
}
