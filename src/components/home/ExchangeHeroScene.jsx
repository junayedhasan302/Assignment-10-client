'use client';

export default function ExchangeHeroScene() {
  return (
    <div className="relative mx-auto w-full max-w-[600px] overflow-hidden rounded-3xl border border-[#dfd7c8] bg-gradient-to-br from-[#ede6d8] via-[#f7f3eb] to-[#e4ede9] p-4 shadow-sm sm:p-6 dark:border-[#253630] dark:from-[#15201c] dark:via-[#0f1916] dark:to-[#132622]">
      {/* Subtle top status badges */}
      <div className="mb-3 flex items-center justify-between gap-2 text-[11px] font-semibold">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0f4c45]/10 px-3 py-1 text-[#0f4c45] dark:bg-teal-400/15 dark:text-teal-300">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0f4c45] dark:bg-teal-300" />
          Seller passes item
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e86a17]/12 px-3 py-1 text-[#c9570f] dark:bg-orange-400/15 dark:text-orange-300">
          Buyer pays securely
          <span className="h-1.5 w-1.5 rounded-full bg-[#e86a17] dark:bg-orange-300" />
        </span>
      </div>

      {/* Pure SVG + CSS Keyframes Exchange Scene */}
      <svg
        viewBox="0 0 640 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Animated illustration showing a seller handing over a pre-owned smartphone and a buyer handing over payment in return."
        className="block h-auto w-full select-none overflow-hidden rounded-2xl"
      >
        <defs>
          <radialGradient id="kbHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0f4c45" stopOpacity="0.16" />
            <stop offset="70%" stopColor="#2d9d8f" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0f4c45" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="kbPhoneScreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1f7a6f" />
            <stop offset="100%" stopColor="#0f4c45" />
          </linearGradient>
        </defs>

        {/* Soft ambient backdrop halo */}
        <circle cx="320" cy="184" r="145" fill="url(#kbHalo)" />

        {/* Subtle circular exchange tracks */}
        <circle
          cx="320"
          cy="184"
          r="94"
          className="kb-sparkle-ring stroke-[#0f4c45] dark:stroke-teal-400"
          strokeWidth="1.5"
          strokeDasharray="6 7"
          strokeOpacity="0.4"
        />
        <circle
          cx="320"
          cy="184"
          r="58"
          className="kb-exchange-pulse stroke-[#e86a17] dark:stroke-orange-400"
          strokeWidth="2"
          strokeOpacity="0.5"
        />

        {/* Center directional arrows */}
        <g className="kb-exchange-pulse">
          <path
            d="M276 92H360M350 82L363 92L350 102"
            className="stroke-[#0f4c45] dark:stroke-teal-300"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M364 276H280M290 266L277 276L290 286"
            className="stroke-[#e86a17] dark:stroke-orange-300"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Left Seller Forearm & Hand */}
        <g className="kb-seller-arm">
          {/* Sleeve cuff */}
          <rect x="-40" y="156" width="128" height="62" rx="18" fill="#0f4c45" />
          <rect x="70" y="154" width="22" height="66" rx="8" fill="#f7f3eb" stroke="#0f4c45" strokeWidth="2.5" />
          {/* Forearm & palm */}
          <path
            d="M88 164H186C202 164 214 174 214 187C214 200 202 210 186 210H88V164Z"
            fill="#e5bb96"
          />
          {/* Stylized fingers curling lightly */}
          <rect x="190" y="164" width="34" height="11" rx="5.5" fill="#d9ab84" />
          <rect x="196" y="176" width="32" height="10.5" rx="5.2" fill="#e5bb96" />
          <rect x="194" y="187.5" width="30" height="10.5" rx="5.2" fill="#d9ab84" />
          <rect x="184" y="198.5" width="28" height="10" rx="5" fill="#e5bb96" />
          {/* Thumb */}
          <rect x="166" y="156" width="36" height="13" rx="6.5" transform="rotate(-12 166 156)" fill="#d6a57c" />
        </g>

        {/* Right Buyer Forearm & Hand */}
        <g className="kb-buyer-arm">
          {/* Sleeve cuff */}
          <rect x="552" y="156" width="128" height="62" rx="18" fill="#e86a17" />
          <rect x="548" y="154" width="22" height="66" rx="8" fill="#f7f3eb" stroke="#c9570f" strokeWidth="2.5" />
          {/* Forearm & palm */}
          <path
            d="M552 164H454C438 164 426 174 426 187C426 200 438 210 454 210H552V164Z"
            fill="#d4a47d"
          />
          {/* Stylized fingers curling lightly */}
          <rect x="416" y="164" width="34" height="11" rx="5.5" fill="#c7956c" />
          <rect x="412" y="176" width="32" height="10.5" rx="5.2" fill="#d4a47d" />
          <rect x="416" y="187.5" width="30" height="10.5" rx="5.2" fill="#c7956c" />
          <rect x="428" y="198.5" width="28" height="10" rx="5" fill="#d4a47d" />
          {/* Thumb */}
          <rect x="438" y="156" width="36" height="13" rx="6.5" transform="rotate(12 438 156)" fill="#c28e64" />
        </g>

        {/* Pre-owned Smartphone (Moves smoothly Seller -> Buyer) */}
        <g className="kb-phone-item">
          <rect
            x="228"
            y="128"
            width="58"
            height="96"
            rx="12"
            fill="#17211e"
            stroke="#0f4c45"
            strokeWidth="2.5"
          />
          <rect x="234" y="138" width="46" height="72" rx="7" fill="url(#kbPhoneScreen)" />
          {/* Subtle screen reflection */}
          <path d="M238 152L258 138H272L238 164V152Z" fill="#f7f3eb" fillOpacity="0.16" />
          {/* Minimal camera notch & home bar */}
          <rect x="249" y="132" width="16" height="3" rx="1.5" fill="#4b5a55" />
          <rect x="246" y="215" width="22" height="3" rx="1.5" fill="#5eead4" fillOpacity="0.7" />
          {/* Small approved check dot on screen */}
          <circle cx="257" cy="174" r="11" fill="#f7f3eb" fillOpacity="0.92" />
          <path
            d="M252 174L255.6 177.6L262.5 170.5"
            stroke="#0f4c45"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Banknotes Stack (Moves smoothly Buyer -> Seller) */}
        <g className="kb-cash-item">
          {/* Back banknote */}
          <rect
            x="344"
            y="194"
            width="84"
            height="46"
            rx="8"
            transform="rotate(-5 344 194)"
            fill="#e86a17"
            stroke="#17211e"
            strokeWidth="2"
          />
          {/* Front banknote */}
          <rect
            x="350"
            y="182"
            width="84"
            height="46"
            rx="8"
            fill="#f5b841"
            stroke="#17211e"
            strokeWidth="2"
          />
          <rect
            x="357"
            y="189"
            width="70"
            height="32"
            rx="4"
            fill="none"
            stroke="#17211e"
            strokeOpacity="0.22"
            strokeWidth="1.5"
          />
          <circle cx="392" cy="205" r="9.5" fill="#f7f3eb" fillOpacity="0.92" />
          <path
            d="M388 205H396M392 201V209"
            stroke="#0f4c45"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Subtle note lines */}
          <rect x="362" y="202" width="12" height="6" rx="2" fill="#0f4c45" fillOpacity="0.35" />
          <rect x="410" y="202" width="12" height="6" rx="2" fill="#0f4c45" fillOpacity="0.35" />
        </g>
      </svg>

      {/* Bottom caption matching real platform flow */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4b5a55] dark:text-[#a4b5af]">
        <span className="font-medium">One gives a pre-owned item.</span>
        <span className="font-semibold text-[#0f4c45] dark:text-teal-300">Both win with Kena-Becha.</span>
      </div>
    </div>
  );
}
