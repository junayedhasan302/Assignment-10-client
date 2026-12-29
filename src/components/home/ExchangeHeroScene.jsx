'use client';

export default function ExchangeHeroScene() {
  return (
    <div className="relative mx-auto w-full max-w-[680px] overflow-hidden rounded-3xl border border-stone-200 bg-[#fff9f2] p-3 shadow-sm sm:p-5 dark:border-stone-800 dark:bg-[#1a1614]">
      {/* Subtle gallery top legend */}
      <div className="mb-2.5 flex items-center justify-between gap-2 px-1 text-[11px] font-semibold">
        <span className="inline-flex items-center gap-1.5 text-orange-700 dark:text-orange-400">
          <span className="h-2 w-2 rounded-full bg-orange-600 dark:bg-orange-400" />
          Seller · Pre-owned item
        </span>
        <span className="inline-flex items-center gap-1.5 text-green-700 dark:text-green-400">
          Buyer · Fair payment
          <span className="h-2 w-2 rounded-full bg-green-600 dark:bg-green-400" />
        </span>
      </div>

      {/* Sculpted Editorial SVG inspired by Michelangelo's The Creation of Adam composition */}
      <svg
        viewBox="0 0 720 370"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Editorial illustration inspired by The Creation of Adam showing two outstretched human hands exchanging a pre-owned smartphone and currency banknotes."
        className="block h-auto w-full select-none overflow-hidden rounded-2xl bg-[#fdf6ec] dark:bg-[#231d19]"
      >
        <defs>
          {/* Warm gallery backdrop */}
          <radialGradient id="kbGalleryGlow" cx="50%" cy="48%" r="52%">
            <stop offset="0%" stopColor="#facc15" stopOpacity="0.16" />
            <stop offset="48%" stopColor="#ea580c" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
          </radialGradient>

          {/* Realistic sculpted skin lighting — Left (Seller) */}
          <linearGradient id="kbSkinLeft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f4cfa8" />
            <stop offset="45%" stopColor="#e2b086" />
            <stop offset="82%" stopColor="#c78d62" />
            <stop offset="100%" stopColor="#a96f48" />
          </linearGradient>

          {/* Realistic sculpted skin lighting — Right (Buyer) */}
          <linearGradient id="kbSkinRight" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#eac197" />
            <stop offset="48%" stopColor="#d49e72" />
            <stop offset="85%" stopColor="#b97d54" />
            <stop offset="100%" stopColor="#99613e" />
          </linearGradient>

          {/* Subtle shadow tones for under-fingers */}
          <linearGradient id="kbFingerShadow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c48a60" />
            <stop offset="100%" stopColor="#9a6441" />
          </linearGradient>

          {/* Tailored sleeves matching original brand identity */}
          <linearGradient id="kbSleeveOrange" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="60%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#c2410c" />
          </linearGradient>

          <linearGradient id="kbSleeveGreen" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="60%" stopColor="#16a34a" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>

          {/* Smartphone screen gradient */}
          <linearGradient id="kbScreenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#292524" />
            <stop offset="50%" stopColor="#44403c" />
            <stop offset="100%" stopColor="#1c1917" />
          </linearGradient>

          {/* Soft drop shadow for floating exchange objects */}
          <filter id="kbSoftShadow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#1c1917" floodOpacity="0.18" />
          </filter>
        </defs>

        {/* Warm focal glow behind the fingertip gap */}
        <circle cx="360" cy="182" r="190" fill="url(#kbGalleryGlow)" />

        {/* Subtle arched motion guides showing true exchange path */}
        <path
          d="M200 132 Q360 72 520 132"
          stroke="#ea580c"
          strokeWidth="1.4"
          strokeOpacity="0.22"
          strokeDasharray="5 6"
          fill="none"
        />
        <path
          d="M520 242 Q360 296 200 242"
          stroke="#16a34a"
          strokeWidth="1.4"
          strokeOpacity="0.22"
          strokeDasharray="5 6"
          fill="none"
        />

        {/* Delicate spark at the iconic fingertip gap */}
        <g className="kb-adam-spark">
          <circle cx="360" cy="182" r="24" fill="#facc15" fillOpacity="0.22" />
          <circle cx="360" cy="182" r="10" fill="#ea580c" fillOpacity="0.28" />
          <circle cx="360" cy="182" r="3.5" fill="#eab308" />
        </g>

        {/* ======================================================
            LEFT ARM & HAND (Seller) — Sculpted anatomical contour
            Reaches gracefully from left with poised index finger
            ====================================================== */}
        <g className="kb-adam-left">
          {/* Rolled shirt sleeve (Orange — primary brand) */}
          <path
            d="M-50 182 C2 178 46 170 92 162 L96 226 C48 232 4 238 -50 244 Z"
            fill="url(#kbSleeveOrange)"
          />
          <path
            d="M84 159 C96 157 104 160 107 166 L112 222 C108 228 99 231 89 229 Z"
            fill="#fffbf7"
            stroke="#c2410c"
            strokeWidth="1.5"
          />

          {/* Forearm tapering naturally to wrist */}
          <path
            d="M104 168 C148 162 198 158 238 156 C252 155 264 156 276 161 L276 202 C258 205 236 206 204 209 C166 213 130 218 106 221 Z"
            fill="url(#kbSkinLeft)"
          />
          {/* Subtle upper forearm highlight */}
          <path
            d="M116 171 C162 164 208 160 250 158"
            stroke="#fce4cc"
            strokeWidth="2.4"
            strokeOpacity="0.65"
            strokeLinecap="round"
          />
          {/* Subtle tendon/vein modeling */}
          <path
            d="M180 184 C205 180 232 176 258 175"
            stroke="#b57a52"
            strokeWidth="1.1"
            strokeOpacity="0.35"
            strokeLinecap="round"
          />

          {/* Back shadowed fingers (ring & pinky stepping gently down) */}
          <path
            d="M272 194 C288 197 302 206 312 218 C315 222 311 226 306 224 C295 217 282 208 266 204 Z"
            fill="url(#kbFingerShadow)"
          />
          <path
            d="M274 186 C294 188 314 196 328 210 C331 214 326 219 321 216 C306 206 290 198 270 195 Z"
            fill="#cc9268"
          />

          {/* Sculpted palm arch & poised middle finger */}
          <path
            d="M274 166 C296 166 322 172 338 186 C343 190 338 196 332 193 C316 183 296 178 274 179 Z"
            fill="#daa47a"
          />

          {/* Iconic gracefully extended INDEX finger (almost touching center) */}
          <path
            d="M262 160 C282 159 306 162 326 169 C335 172 344 175 350 179 C353 181 351 186 346 185 C334 182 320 178 302 174 C286 171 272 170 258 171 Z"
            fill="url(#kbSkinLeft)"
          />
          {/* Index fingernail glint */}
          <ellipse cx="347" cy="180.5" rx="3.8" ry="1.8" transform="rotate(14 347 180.5)" fill="#fbe8d6" fillOpacity="0.85" />

          {/* Natural thumb tucked subtly under palm arch */}
          <path
            d="M236 196 C250 196 266 202 276 212 C280 216 276 221 270 219 C258 214 244 208 230 207 Z"
            fill="#d2996f"
          />
        </g>

        {/* ======================================================
            RIGHT ARM & HAND (Buyer) — Mirror anatomical contour
            Extending gracefully from right with poised index finger
            ====================================================== */}
        <g className="kb-adam-right">
          {/* Rolled shirt sleeve (Green — trust/buyer) */}
          <path
            d="M770 182 C718 178 674 170 628 162 L624 226 C672 232 716 238 770 244 Z"
            fill="url(#kbSleeveGreen)"
          />
          <path
            d="M636 159 C624 157 616 160 613 166 L608 222 C612 228 621 231 631 229 Z"
            fill="#fffbf7"
            stroke="#15803d"
            strokeWidth="1.5"
          />

          {/* Forearm tapering naturally to wrist */}
          <path
            d="M616 168 C572 162 522 158 482 156 C468 155 456 156 444 161 L444 202 C462 205 484 206 516 209 C554 213 590 218 614 221 Z"
            fill="url(#kbSkinRight)"
          />
          {/* Subtle upper forearm highlight */}
          <path
            d="M604 171 C558 164 512 160 470 158"
            stroke="#f7d8b8"
            strokeWidth="2.4"
            strokeOpacity="0.6"
            strokeLinecap="round"
          />
          <path
            d="M540 184 C515 180 488 176 462 175"
            stroke="#9a6441"
            strokeWidth="1.1"
            strokeOpacity="0.35"
            strokeLinecap="round"
          />

          {/* Back shadowed fingers */}
          <path
            d="M448 194 C432 197 418 206 408 218 C405 222 409 226 414 224 C425 217 438 208 454 204 Z"
            fill="url(#kbFingerShadow)"
          />
          <path
            d="M446 186 C426 188 406 196 392 210 C389 214 394 219 399 216 C414 206 430 198 450 195 Z"
            fill="#bf855c"
          />

          {/* Middle finger gracefully curving */}
          <path
            d="M446 166 C424 166 398 172 382 186 C377 190 382 196 388 193 C404 183 424 178 446 179 Z"
            fill="#ce966c"
          />

          {/* Iconic extended INDEX finger (almost touching seller's fingertip) */}
          <path
            d="M458 160 C438 159 414 162 394 169 C385 172 376 175 370 179 C367 181 369 186 374 185 C386 182 400 178 418 174 C434 171 448 170 462 171 Z"
            fill="url(#kbSkinRight)"
          />
          <ellipse cx="373" cy="180.5" rx="3.8" ry="1.8" transform="rotate(-14 373 180.5)" fill="#f7dec2" fillOpacity="0.82" />

          {/* Thumb */}
          <path
            d="M484 196 C470 196 454 202 444 212 C440 216 444 221 450 219 C462 214 476 208 490 207 Z"
            fill="#c48a60"
          />
        </g>

        {/* ======================================================
            EXCHANGE OBJECT 1: Pre-Owned Smartphone
            Genuine spatial arc travel: Seller (left) -> Buyer (right)
            ====================================================== */}
        <g className="kb-adam-phone" filter="url(#kbSoftShadow)">
          <rect
            x="248"
            y="108"
            width="50"
            height="86"
            rx="10"
            fill="#1c1917"
            stroke="#57534e"
            strokeWidth="1.6"
          />
          <rect x="252" y="114" width="42" height="72" rx="6" fill="url(#kbScreenGrad)" />
          {/* Screen UI preview — subtle verified listing card */}
          <rect x="257" y="122" width="32" height="22" rx="3.5" fill="#fff4ec" fillOpacity="0.92" />
          <circle cx="265" cy="133" r="5" fill="#ea580c" />
          <rect x="273" y="129" width="12" height="3" rx="1.5" fill="#57534e" />
          <rect x="273" y="135" width="9" height="2.5" rx="1.2" fill="#a8a29e" />
          {/* Subtle yellow badge + green check */}
          <rect x="257" y="150" width="22" height="5" rx="2.5" fill="#facc15" fillOpacity="0.9" />
          <circle cx="283" cy="152.5" r="5" fill="#16a34a" />
          <path
            d="M280.6 152.6L282.3 154.3L285.5 151"
            stroke="#ffffff"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Subtle glass reflection */}
          <path d="M254 128L272 114H284L254 140V128Z" fill="#ffffff" fillOpacity="0.12" />
          {/* Home bar */}
          <rect x="265" y="180" width="16" height="2.2" rx="1.1" fill="#e7e0d8" fillOpacity="0.7" />
        </g>

        {/* ======================================================
            EXCHANGE OBJECT 2: Recognizable Currency Banknotes
            Genuine spatial arc travel: Buyer (right) -> Seller (left)
            ====================================================== */}
        <g className="kb-adam-notes" filter="url(#kbSoftShadow)">
          {/* Back banknote */}
          <rect
            x="412"
            y="206"
            width="78"
            height="42"
            rx="5"
            transform="rotate(-7 412 206)"
            fill="#15803d"
            stroke="#052e16"
            strokeWidth="1.2"
          />
          {/* Front detailed banknote */}
          <rect
            x="418"
            y="196"
            width="78"
            height="42"
            rx="5"
            fill="#dcfce7"
            stroke="#16a34a"
            strokeWidth="1.8"
          />
          {/* Inner engraved border */}
          <rect
            x="423"
            y="201"
            width="68"
            height="32"
            rx="2.5"
            fill="none"
            stroke="#16a34a"
            strokeOpacity="0.55"
            strokeWidth="1"
            strokeDasharray="3 2"
          />
          {/* Security ribbon (red/gold accent) */}
          <rect x="441" y="196" width="3.5" height="42" fill="#dc2626" fillOpacity="0.32" />
          {/* Central emblem medallion */}
          <circle cx="457" cy="217" r="9.5" fill="#16a34a" fillOpacity="0.16" stroke="#16a34a" strokeWidth="1.2" />
          <text
            x="457"
            y="221"
            textAnchor="middle"
            fill="#15803d"
            fontFamily="Manrope, system-ui, sans-serif"
            fontSize="11"
            fontWeight="800"
          >
            ৳
          </text>
          {/* Corner marks */}
          <text x="427" y="210" fill="#15803d" fontSize="6.5" fontWeight="700" fontFamily="Manrope, sans-serif">
            BDT
          </text>
          <text x="486" y="230" textAnchor="end" fill="#15803d" fontSize="6.5" fontWeight="700" fontFamily="Manrope, sans-serif">
            BDT
          </text>
        </g>
      </svg>

      {/* Bottom concise storytelling caption */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-stone-600 dark:text-stone-400">
        <span>One passes a pre-loved item. The other pays fairly.</span>
        <span className="font-semibold text-orange-600 dark:text-orange-400">
          Verified on Kena-Becha
        </span>
      </div>
    </div>
  );
}
