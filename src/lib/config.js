const isProduction = process.env.NODE_ENV === 'production';
const explicitApiUrl = (process.env.NEXT_PUBLIC_API_URL || '').trim().replace(/\/+$/, '');
const explicitAuthUrl = (process.env.NEXT_PUBLIC_BETTER_AUTH_URL || '').trim().replace(/\/+$/, '');

// In production, default to same-origin relative `/api/*` (proxied by Next.js rewrites).
// Never fall back to localhost in production builds, and never read BACKEND_API_URL in client code.
const resolvedApiUrl = explicitApiUrl || (isProduction ? '' : 'http://localhost:5000');
const resolvedAuthUrl = explicitAuthUrl || explicitApiUrl || (isProduction ? '' : 'http://localhost:5000');

export const APP_CONFIG = {
  name: process.env.NEXT_PUBLIC_APP_NAME || 'Kena-Becha',
  bengaliName: 'কেনা-বেচা',
  tagline: 'Trusted Community Marketplace for Pre-Owned Goods',
  apiUrl: resolvedApiUrl,
  authUrl: resolvedAuthUrl,
  currencySymbol: 'BDT',
};

export const LISTING_CONDITIONS = [
  { value: 'new', label: 'Brand New' },
  { value: 'like-new', label: 'Like New' },
  { value: 'good', label: 'Good' },
  { value: 'fair', label: 'Fair' },
  { value: 'used', label: 'Used' },
];

function normalizeCurrencyCode(currency) {
  if (typeof currency !== 'string') return null;
  const trimmed = currency.trim().toLowerCase();
  if (!trimmed || trimmed === 'unknown') return null;
  return trimmed.toUpperCase();
}

export function formatCurrencyCode(currency) {
  return normalizeCurrencyCode(currency) || 'Unknown';
}

export function formatPrice(amount, currency) {
  const num = Number(amount || 0);
  if (currency === undefined) {
    return `${APP_CONFIG.currencySymbol} ${num.toLocaleString('en-US')}`;
  }
  const code = normalizeCurrencyCode(currency);
  if (!code) {
    return `${num.toLocaleString('en-US')} (Unknown currency)`;
  }
  return `${code} ${num.toLocaleString('en-US')}`;
}

export function formatOrderPrice(amount, currency) {
  const num = Number(amount || 0);
  const code = normalizeCurrencyCode(currency);
  if (!code) {
    return `${num.toLocaleString('en-US')} (Unknown currency)`;
  }
  return `${code} ${num.toLocaleString('en-US')}`;
}

const CURRENCY_SORT_ORDER = { bdt: 0, usd: 1 };

export function formatCurrencyTotals(totalsByCurrency) {
  if (!totalsByCurrency || typeof totalsByCurrency !== 'object') return [];
  return Object.entries(totalsByCurrency)
    .filter(([, value]) => value !== null && value !== undefined)
    .sort(([a], [b]) => {
      const rankA = CURRENCY_SORT_ORDER[a.toLowerCase()] ?? 99;
      const rankB = CURRENCY_SORT_ORDER[b.toLowerCase()] ?? 99;
      if (rankA !== rankB) return rankA - rankB;
      return a.localeCompare(b);
    })
    .map(([currency, value]) => formatOrderPrice(value, currency));
}

export function formatDate(dateInput) {
  if (!dateInput) return '—';
  return new Date(dateInput).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
