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
      <rect width="64" height="64" rx="16" className="fill-[#0f4c45] dark:fill-[#146359]" />
      <circle
        cx="32"
        cy="32"
        r="17"
        stroke="#2D9D8F"
        strokeWidth="1.5"
        strokeOpacity="0.35"
        strokeDasharray="4 4"
      />
      <path
        d="M28 15.5H39.5M36.5 12.5L40 15.5L36.5 18.5"
        stroke="#F7F3EB"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 48.5H24.5M27.5 45.5L24 48.5L27.5 51.5"
        stroke="#F5B841"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Left seller hand holding pre-owned smartphone */}
      <path
        d="M9 28.5H17.5C19.5 28.5 21 29.8 21.5 31.6L22 33.5C22.4 35.1 21.2 36.5 19.6 36.5H9V28.5Z"
        fill="#E8C2A0"
      />
      <rect
        x="20"
        y="19"
        width="12.5"
        height="20"
        rx="3"
        transform="rotate(-10 20 19)"
        fill="#F7F3EB"
        stroke="#0B3934"
        strokeWidth="1.4"
      />
      <rect
        x="22.1"
        y="21.6"
        width="8.5"
        height="12.6"
        rx="1.4"
        transform="rotate(-10 22.1 21.6)"
        fill="#1F7A6F"
      />
      <circle cx="27.4" cy="36.3" r="1" fill="#0F4C45" />
      <rect x="17.5" y="28.2" width="5.6" height="3.2" rx="1.6" fill="#D9AB86" />
      {/* Right buyer hand holding banknotes */}
      <path
        d="M55 35.5H46.5C44.5 35.5 43 34.2 42.5 32.4L42 30.5C41.6 28.9 42.8 27.5 44.4 27.5H55V35.5Z"
        fill="#D6A982"
      />
      <rect
        x="31"
        y="28"
        width="16.5"
        height="10"
        rx="2.2"
        transform="rotate(9 31 28)"
        fill="#E86A17"
        stroke="#0B3934"
        strokeWidth="1.3"
      />
      <rect
        x="32.5"
        y="25.2"
        width="16.5"
        height="10"
        rx="2.2"
        transform="rotate(3 32.5 25.2)"
        fill="#F5B841"
        stroke="#0B3934"
        strokeWidth="1.3"
      />
      <circle cx="40.7" cy="30.2" r="2.1" fill="#F7F3EB" fillOpacity="0.9" />
      <rect x="40.9" y="32.6" width="5.6" height="3.2" rx="1.6" fill="#C4956E" />
    </svg>
  );
}

export default function BrandLogo({ inverted = false, compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandIcon size={compact ? 32 : 38} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-lg font-extrabold tracking-tight ${
            inverted ? 'text-[#f7f3eb]' : 'text-[#17211e] dark:text-[#f7f3eb]'
          }`}
        >
          Kena-Becha
        </span>
        <span
          className={`text-[11px] font-semibold mt-0.5 ${
            inverted ? 'text-teal-300' : 'text-[#0f4c45] dark:text-teal-300'
          }`}
        >
          {APP_CONFIG.bengaliName}
        </span>
      </span>
    </span>
  );
}
