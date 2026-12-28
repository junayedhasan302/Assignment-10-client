export const APP_CONFIG = {
  name: process.env.NEXT_PUBLIC_APP_NAME || 'kena-becha',
  bengaliName: 'কেনা-বেচা',
  tagline: 'Trusted Community Marketplace for Pre-Owned Goods',
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000',
  authUrl: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000',
  currencySymbol: 'BDT',
};

export const LISTING_CONDITIONS = [
  { value: 'new', label: 'Brand New' },
  { value: 'like-new', label: 'Like New' },
  { value: 'good', label: 'Good' },
  { value: 'fair', label: 'Fair' },
  { value: 'used', label: 'Used' },
];

export function formatPrice(amount) {
  const num = Number(amount || 0);
  return `${APP_CONFIG.currencySymbol} ${num.toLocaleString('en-US')}`;
}

export function formatDate(dateInput) {
  if (!dateInput) return '—';
  return new Date(dateInput).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
