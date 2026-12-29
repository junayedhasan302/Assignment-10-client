import { APP_CONFIG } from '@/lib/config';

export function BrandIcon({ size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="16" className="fill-orange-600 dark:fill-orange-500" />
      {/* Upper exchange arrow: product moves right (yellow) */}
      <path d="M18 20H30" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M26.5 15.5L31 20L26.5 24.5"
        stroke="#FACC15"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Lower exchange arrow: money moves left (soft green) */}
      <path d="M46 44H34" stroke="#BBF7D0" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M37.5 39.5L33 44L37.5 48.5"
        stroke="#BBF7D0"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Pre-owned product parcel (red ribbon) */}
      <rect x="34" y="13" width="16" height="15" rx="3.5" fill="#FFFFFF" />
      <path d="M34 19.5H50" stroke="#DC2626" strokeWidth="2.6" />
      <path d="M42 13V19.5" stroke="#DC2626" strokeWidth="2.6" />
      {/* Currency banknote (green + yellow seal) */}
      <rect x="14" y="36" width="18" height="13" rx="3" fill="#16A34A" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="23" cy="42.5" r="2.6" fill="#FACC15" />
      {/* Minimalist opposing hand gestures cradling the exchange */}
      <path d="M9 32.5C12.5 29.5 17 29.5 22 31" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      <path d="M55 31.5C51.5 34.5 47 34.5 42 33" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function BrandLogo({ inverted = false, compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandIcon size={compact ? 32 : 36} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-lg font-extrabold tracking-tight ${
            inverted ? 'text-white' : 'text-stone-900 dark:text-stone-50'
          }`}
        >
          Kena-Becha
        </span>
        <span
          className={`text-[11px] font-medium mt-0.5 ${
            inverted ? 'text-orange-300' : 'text-orange-600 dark:text-orange-400'
          }`}
        >
          {APP_CONFIG.bengaliName}
        </span>
      </span>
    </span>
  );
}
