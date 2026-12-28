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
      <path
        d="M20 23h17l7 7-13 13-11-11V23z"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <circle cx="27" cy="29" r="2.6" fill="#FACC15" />
      <path
        d="M43 18c4 3.5 5.5 9 3.5 14"
        stroke="#FACC15"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M21 46c-4-3.5-5.5-9-3.5-14"
        stroke="#22C55E"
        strokeWidth="3"
        strokeLinecap="round"
      />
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
          {APP_CONFIG.name}
        </span>
        <span
          className={`text-[11px] font-medium ${
            inverted ? 'text-stone-400' : 'text-orange-600 dark:text-orange-400'
          }`}
        >
          {APP_CONFIG.bengaliName}
        </span>
      </span>
    </span>
  );
}
