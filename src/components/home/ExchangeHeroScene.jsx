'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Reusable anatomically-proportioned realistic fingernail with subtle lunula
 * and soft curved studio highlight (zero harsh outlines).
 */
function Fingernail({ cx, cy, rx, ry, rotate = 0, mirror = false }) {
  const dir = mirror ? -1 : 1;
  return (
    <g transform={`rotate(${rotate} ${cx} ${cy})`}>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#f4d8c4" fillOpacity="0.92" />
      <ellipse cx={cx - dir * rx * 0.45} cy={cy} rx={rx * 0.34} ry={ry * 0.62} fill="#fcf0e6" fillOpacity="0.72" />
      <ellipse cx={cx + dir * rx * 0.08} cy={cy - ry * 0.28} rx={rx * 0.62} ry={ry * 0.24} fill="#ffffff" fillOpacity="0.58" />
    </g>
  );
}

/**
 * Subtle knuckle ridge + fine dorsal joint crease pair for anatomical realism.
 */
function JointCrease({ x, y, angle = 0, length = 8, opacity = 0.28 }) {
  return (
    <g transform={`rotate(${angle} ${x} ${y})`} opacity={opacity}>
      <path
        d={`M${x} ${y - length / 2} Q${x + 1.5} ${y} ${x} ${y + length / 2}`}
        stroke="#8d5533"
        strokeWidth="1.05"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={`M${x + 2.4} ${y - length * 0.38} Q${x + 3.4} ${y} ${x + 2.4} ${y + length * 0.38}`}
        stroke="#8d5533"
        strokeWidth="0.7"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

/**
 * Detailed Pre-Owned Smartphone (3D-angled metallic side thickness, rear camera bump hint,
 * OLED glass sweep, subtle verified listing UI card, contact shadow).
 */
function SmartphoneObject() {
  return (
    <g className="kb-cine-phone" filter="url(#kbObjectShadow)">
      {/* 3D Metallic chassis edge / thickness */}
      <rect x="242" y="109" width="54" height="90" rx="11" fill="#44403c" />
      <rect x="239" y="108" width="54" height="90" rx="11" fill="#1c1917" />
      {/* Side power/volume buttons */}
      <rect x="293" y="128" width="2.2" height="12" rx="1" fill="#57534e" />
      <rect x="237.5" y="126" width="2" height="9" rx="1" fill="#57534e" />
      <rect x="237.5" y="138" width="2" height="14" rx="1" fill="#57534e" />
      {/* Rear camera edge bump hint */}
      <rect x="288" y="114" width="3.2" height="10" rx="1.4" fill="#292524" />
      {/* Inner OLED Glass */}
      <rect x="242.5" y="112" width="47" height="82" rx="8" fill="url(#kbPhoneOled)" />
      {/* Subtle dynamic island / speaker */}
      <rect x="259" y="115.5" width="14" height="3.2" rx="1.6" fill="#0c0a09" />
      {/* Marketplace preview UI on screen */}
      <rect x="247" y="124" width="38" height="28" rx="4.5" fill="#fffaf3" fillOpacity="0.95" />
      <rect x="250" y="127" width="15" height="15" rx="3" fill="#ffedd5" />
      <circle cx="257.5" cy="134.5" r="4.5" fill="#ea580c" />
      <rect x="268" y="129" width="13.5" height="2.6" rx="1.3" fill="#44403c" />
      <rect x="268" y="134" width="10" height="2.2" rx="1.1" fill="#a8a29e" />
      <rect x="268" y="139" width="12" height="3" rx="1.5" fill="#16a34a" fillOpacity="0.88" />
      <rect x="250" y="146" width="20" height="3" rx="1.5" fill="#eab308" fillOpacity="0.85" />
      {/* Condition / verified footer pills */}
      <rect x="247" y="158" width="26" height="6" rx="3" fill="#292524" />
      <rect x="249" y="160" width="16" height="2" rx="1" fill="#facc15" fillOpacity="0.85" />
      <circle cx="280" cy="161" r="5" fill="#16a34a" />
      <path
        d="M277.6 161.1L279.3 162.8L282.5 159.4"
        stroke="#ffffff"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Subtle diagonal glass reflection */}
      <path d="M243 136L271 112H286L243 151V136Z" fill="#ffffff" fillOpacity="0.11" />
      {/* Home indicator bar */}
      <rect x="258" y="188.5" width="16" height="2.2" rx="1.1" fill="#e7e0d8" fillOpacity="0.65" />
      {/* Rim highlight on frame */}
      <rect x="240" y="109" width="52" height="88" rx="10" fill="none" stroke="#78716c" strokeOpacity="0.35" strokeWidth="1" />
    </g>
  );
}

/**
 * Fanned 3-layer Bangladeshi Banknote-Inspired Stack (stylized commercial design,
 * NOT a counterfeit reproduction of real currency). Clearly communicates BDT payment.
 */
function BanknoteStack() {
  return (
    <g className="kb-cine-notes" filter="url(#kbObjectShadow)">
      {/* Bottom banknote (depth layer 1) */}
      <g transform="rotate(-10 448 216)">
        <rect x="406" y="198" width="84" height="44" rx="4.5" fill="#14532d" />
        <rect x="410" y="202" width="76" height="36" rx="2" fill="#166534" stroke="#86efac" strokeOpacity="0.4" strokeWidth="1" />
      </g>
      {/* Middle banknote (depth layer 2) */}
      <g transform="rotate(-4 452 212)">
        <rect x="410" y="192" width="84" height="44" rx="4.5" fill="#15803d" />
        <rect x="414" y="196" width="76" height="36" rx="2" fill="#bbf7d0" fillOpacity="0.92" stroke="#15803d" strokeWidth="1.2" />
      </g>
      {/* Top crisp banknote */}
      <g transform="rotate(1 456 208)">
        <rect x="414" y="186" width="84" height="44" rx="4.5" fill="#ecfdf5" stroke="#16a34a" strokeWidth="1.6" />
        {/* Fine ornamental inner frame */}
        <rect x="419" y="191" width="74" height="34" rx="2" fill="none" stroke="#15803d" strokeOpacity="0.55" strokeWidth="0.9" strokeDasharray="3 1.5" />
        {/* Subtle guilloché wave lines */}
        <path d="M420 218 Q438 210 456 218 T492 218" stroke="#16a34a" strokeOpacity="0.18" strokeWidth="1" fill="none" />
        <path d="M420 222 Q438 214 456 222 T492 222" stroke="#16a34a" strokeOpacity="0.15" strokeWidth="0.9" fill="none" />
        {/* Security foil strip */}
        <rect x="438" y="186" width="4" height="44" fill="url(#kbFoilStrip)" fillOpacity="0.55" />
        {/* Central medallion with Taka symbol */}
        <circle cx="458" cy="208" r="10.5" fill="#dcfce7" stroke="#15803d" strokeWidth="1.2" />
        <circle cx="458" cy="208" r="8" fill="none" stroke="#16a34a" strokeOpacity="0.45" strokeWidth="0.8" />
        <text
          x="458"
          y="212.5"
          textAnchor="middle"
          fill="#14532d"
          fontFamily="Manrope, system-ui, sans-serif"
          fontSize="12"
          fontWeight="800"
        >
          ৳
        </text>
        {/* Stylized corner markings */}
        <text x="424" y="200" fill="#15803d" fontSize="6.5" fontWeight="700" fontFamily="Manrope, sans-serif">
          BDT
        </text>
        <text x="488" y="221" textAnchor="end" fill="#15803d" fontSize="6.5" fontWeight="700" fontFamily="Manrope, sans-serif">
          BDT
        </text>
        {/* Paper wrap band hint */}
        <rect x="470" y="186" width="7" height="44" fill="#facc15" fillOpacity="0.4" />
        <line x1="470" y1="186" x2="470" y2="230" stroke="#ca8a04" strokeOpacity="0.35" strokeWidth="0.7" />
      </g>
    </g>
  );
}

/**
 * Seller's Left Forearm & 5-Finger Anatomically Sculpted Hand.
 * Features tapered forearm, wrist transition, subtle dorsal veins/tendons,
 * thenar pad, 5 individually contoured fingers, joint creases, curved nails,
 * and subtle skin-pore texture overlay.
 */
function SellerLeftHand() {
  return (
    <g className="kb-cine-left">
      <g className="kb-cine-left-wrist">
        {/* Tailored casual sleeve — Brand Orange accent (keeps skin completely natural) */}
        <path
          d="M-110 182 C-42 176 28 166 86 158 L92 228 C34 234 -36 242 -110 248 Z"
          fill="url(#kbSleeveSeller)"
        />
        {/* Sleeve fabric fold highlights & shadow */}
        <path d="M-85 190 Q0 176 80 166" stroke="#fdba74" strokeOpacity="0.38" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M-85 224 Q0 216 84 210" stroke="#9a3412" strokeOpacity="0.42" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Crisp folded white linen cuff */}
        <path
          d="M78 156 C92 154 102 157 106 164 L112 224 C107 230 96 233 84 230 Z"
          fill="url(#kbCuffWhite)"
        />
        <path d="M106 164 L112 224" stroke="#d6d3d1" strokeWidth="1.2" />

        {/* Layer 1: Back shadowed fingers — Pinky (5) & Ring (4) */}
        <path
          d="M270 193 C286 197 300 206 310 219 C313 223 309 228 303 225 C291 217 278 208 263 203 Z"
          fill="url(#kbSkinLeftDeep)"
        />
        <Fingernail cx={307.5} cy={220} rx={3.1} ry={1.3} rotate={34} />
        <JointCrease x={288} y={208} angle={32} length={6} opacity={0.22} />

        <path
          d="M272 185 C293 188 313 197 328 212 C332 216 327 221 321 218 C306 207 289 199 268 195 Z"
          fill="url(#kbSkinLeftMid)"
        />
        <Fingernail cx={325.5} cy={213} rx={3.6} ry={1.55} rotate={30} />
        <JointCrease x={294} y={197} angle={24} length={7} opacity={0.25} />
        <JointCrease x={312} y={206} angle={30} length={6} opacity={0.22} />

        {/* Layer 2: Main Forearm, Wrist, Dorsal Hand & Thumb */}
        <g clipPath="url(#kbLeftSkinClip)">
          <path
            d="M102 166 C146 160 196 156 234 154 C250 153 268 155 280 163 C284 166 286 184 282 197 C278 204 268 206 254 206 C224 208 188 212 152 217 C130 220 114 222 104 223 Z"
            fill="url(#kbSkinLeftMain)"
          />
          {/* Subtle organic skin-pore micro-texture */}
          <rect x="96" y="148" width="200" height="82" filter="url(#kbSkinPores)" opacity="0.065" />
        </g>

        {/* Wrist bone & forearm muscle light modeling */}
        <path
          d="M114 169 C158 162 204 158 248 156"
          stroke="#fde8d4"
          strokeOpacity="0.62"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M116 218 C158 212 202 207 248 203"
          stroke="#8d5533"
          strokeOpacity="0.28"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Subtle anatomical dorsal veins & tendons */}
        <path
          d="M156 184 C182 179 208 175 236 173 C248 172 258 171 268 171"
          stroke="#a46c49"
          strokeOpacity="0.24"
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M174 191 C198 186 222 183 248 181"
          stroke="#a46c49"
          strokeOpacity="0.2"
          strokeWidth="1.0"
          strokeLinecap="round"
          fill="none"
        />
        {/* Metacarpal knuckle highlights */}
        <ellipse cx="268" cy="166" rx="5" ry="3.2" fill="#f7dec8" fillOpacity="0.48" />
        <ellipse cx="272" cy="175" rx="4.6" ry="3" fill="#f7dec8" fillOpacity="0.38" />
        <ellipse cx="270" cy="184" rx="4" ry="2.6" fill="#e9bfa0" fillOpacity="0.32" />

        {/* Thumb (1) — Thenar eminence pad + articulated phalanx */}
        <path
          d="M226 196 C242 195 260 202 272 214 C276 218 271 224 264 221 C250 215 236 208 220 206 Z"
          fill="url(#kbSkinLeftMid)"
        />
        <Fingernail cx={269} cy={216} rx={4.2} ry={1.7} rotate={24} />
        <JointCrease x={248} y={206} angle={26} length={7.5} opacity={0.28} />

        {/* Layer 3: Middle finger (3) — slightly longer, relaxed poise */}
        <path
          d="M270 169 C294 168 320 175 339 190 C344 194 339 200 332 197 C315 186 294 180 270 181 Z"
          fill="url(#kbSkinLeftMain)"
        />
        <Fingernail cx={336.5} cy={191.5} rx={4.1} ry={1.7} rotate={22} />
        <JointCrease x={296} y={176} angle={14} length={8} opacity={0.28} />
        <JointCrease x={319} y={183} angle={20} length={6.5} opacity={0.24} />

        {/* Layer 4: Iconic extended INDEX finger (2) — Hero focal anatomy */}
        <path
          d="M258 159 C282 158 308 161 330 168 C340 171 349 174 355 178 C358 180 356 186 350 185 C337 182 322 178 303 174 C285 170 270 170 256 171 Z"
          fill="url(#kbSkinLeftMain)"
        />
        {/* Rim light along upper index ridge */}
        <path
          d="M266 160 C292 159 318 163 344 173"
          stroke="#feece0"
          strokeOpacity="0.65"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
        <JointCrease x={286} y={165} angle={8} length={8.5} opacity={0.32} />
        <JointCrease x={318} y={171} angle={12} length={7.5} opacity={0.28} />
        <Fingernail cx={351.5} cy={180} rx={4.5} ry={1.9} rotate={14} />

        {/* Subtle contact shadow cast beneath palm on incoming objects */}
        <ellipse cx="268" cy="201" rx="22" ry="4" fill="#57311b" fillOpacity="0.14" />
      </g>
    </g>
  );
}

/**
 * Buyer's Right Forearm & 5-Finger Anatomically Sculpted Hand (mirrored composition
 * with subtly distinct natural finger stagger and lighting from same top-left studio key).
 */
function BuyerRightHand() {
  return (
    <g className="kb-cine-right">
      <g className="kb-cine-right-wrist">
        {/* Tailored casual sleeve — Brand Green trust accent (keeps skin natural) */}
        <path
          d="M830 182 C762 176 692 166 634 158 L628 228 C686 234 756 242 830 248 Z"
          fill="url(#kbSleeveBuyer)"
        />
        <path d="M805 190 Q720 176 640 166" stroke="#86efac" strokeOpacity="0.32" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M805 224 Q720 216 636 210" stroke="#14532d" strokeOpacity="0.46" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Crisp folded white linen cuff */}
        <path
          d="M642 156 C628 154 618 157 614 164 L608 224 C613 230 624 233 636 230 Z"
          fill="url(#kbCuffWhite)"
        />
        <path d="M614 164 L608 224" stroke="#d6d3d1" strokeWidth="1.2" />

        {/* Layer 1: Back shadowed fingers — Pinky (5) & Ring (4) */}
        <path
          d="M450 193 C434 197 420 206 410 219 C407 223 411 228 417 225 C429 217 442 208 457 203 Z"
          fill="url(#kbSkinRightDeep)"
        />
        <Fingernail cx={412.5} cy={220} rx={3.1} ry={1.3} rotate={-34} mirror />
        <JointCrease x={432} y={208} angle={-32} length={6} opacity={0.22} />

        <path
          d="M448 185 C427 188 407 197 392 212 C388 216 393 221 399 218 C414 207 431 199 452 195 Z"
          fill="url(#kbSkinRightMid)"
        />
        <Fingernail cx={394.5} cy={213} rx={3.6} ry={1.55} rotate={-30} mirror />
        <JointCrease x={426} y={197} angle={-24} length={7} opacity={0.25} />
        <JointCrease x={408} y={206} angle={-30} length={6} opacity={0.22} />

        {/* Layer 2: Main Forearm, Wrist, Dorsal Hand */}
        <g clipPath="url(#kbRightSkinClip)">
          <path
            d="M618 166 C574 160 524 156 486 154 C470 153 452 155 440 163 C436 166 434 184 438 197 C442 204 452 206 466 206 C496 208 532 212 568 217 C590 220 606 222 616 223 Z"
            fill="url(#kbSkinRightMain)"
          />
          <rect x="424" y="148" width="200" height="82" filter="url(#kbSkinPores)" opacity="0.065" />
        </g>

        {/* Wrist bone & forearm lighting */}
        <path
          d="M606 169 C562 162 516 158 472 156"
          stroke="#fbe4cc"
          strokeOpacity="0.56"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M604 218 C562 212 518 207 472 203"
          stroke="#7c4727"
          strokeOpacity="0.3"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Subtle dorsal veins & tendons */}
        <path
          d="M564 184 C538 179 512 175 484 173 C472 172 462 171 452 171"
          stroke="#965e3b"
          strokeOpacity="0.24"
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M546 191 C522 186 498 183 472 181"
          stroke="#965e3b"
          strokeOpacity="0.2"
          strokeWidth="1.0"
          strokeLinecap="round"
          fill="none"
        />
        {/* Metacarpal knuckle highlights */}
        <ellipse cx="452" cy="166" rx="5" ry="3.2" fill="#f3d4b8" fillOpacity="0.44" />
        <ellipse cx="448" cy="175" rx="4.6" ry="3" fill="#f3d4b8" fillOpacity="0.34" />
        <ellipse cx="450" cy="184" rx="4" ry="2.6" fill="#dfb18d" fillOpacity="0.3" />

        {/* Thumb (1) */}
        <path
          d="M494 196 C478 195 460 202 448 214 C444 218 449 224 456 221 C470 215 484 208 500 206 Z"
          fill="url(#kbSkinRightMid)"
        />
        <Fingernail cx={451} cy={216} rx={4.2} ry={1.7} rotate={-24} mirror />
        <JointCrease x={472} y={206} angle={-26} length={7.5} opacity={0.28} />

        {/* Layer 3: Middle finger (3) */}
        <path
          d="M450 169 C426 168 400 175 381 190 C376 194 381 200 388 197 C405 186 426 180 450 181 Z"
          fill="url(#kbSkinRightMain)"
        />
        <Fingernail cx={383.5} cy={191.5} rx={4.1} ry={1.7} rotate={-22} mirror />
        <JointCrease x={424} y={176} angle={-14} length={8} opacity={0.28} />
        <JointCrease x={401} y={183} angle={-20} length={6.5} opacity={0.24} />

        {/* Layer 4: Iconic extended INDEX finger (2) */}
        <path
          d="M462 159 C438 158 412 161 390 168 C380 171 371 174 365 178 C362 180 364 186 370 185 C383 182 398 178 417 174 C435 170 450 170 464 171 Z"
          fill="url(#kbSkinRightMain)"
        />
        <path
          d="M454 160 C428 159 402 163 376 173"
          stroke="#fde4ce"
          strokeOpacity="0.6"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
        <JointCrease x={434} y={165} angle={-8} length={8.5} opacity={0.32} />
        <JointCrease x={402} y={171} angle={-12} length={7.5} opacity={0.28} />
        <Fingernail cx={368.5} cy={180} rx={4.5} ry={1.9} rotate={-14} mirror />

        {/* Subtle contact shadow */}
        <ellipse cx="452" cy="201" rx="22" ry="4" fill="#4f2b16" fillOpacity="0.14" />
      </g>
    </g>
  );
}

export default function ExchangeHeroScene() {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative mx-auto w-full max-w-[700px] overflow-hidden rounded-3xl border border-stone-200 bg-[#fff9f2] p-3 shadow-sm sm:p-5 dark:border-stone-800 dark:bg-[#1a1614] ${
        inView ? '' : 'kb-paused'
      }`}
    >
      {/* Subtle gallery header */}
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

      {/* Detailed Layered Anatomical SVG Exchange Scene */}
      <svg
        viewBox="0 0 720 368"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Detailed animated illustration inspired by Michelangelo's The Creation of Adam showing two anatomically contoured human hands nearly touching at the fingertips and physically exchanging a pre-owned smartphone for Bangladeshi banknotes."
        className="block h-auto w-full select-none overflow-hidden rounded-2xl bg-[#fcf5eb] dark:bg-[#231d19]"
      >
        <defs>
          {/* Ambient studio halo around focal fingertip gap */}
          <radialGradient id="kbStudioBackdrop" cx="50%" cy="48%" r="54%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.22" />
            <stop offset="46%" stopColor="#ea580c" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
          </radialGradient>

          {/* Subtle organic skin-pore texture filter */}
          <filter id="kbSkinPores" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.92" numOctaves="3" seed="11" result="noise" />
            <feDiffuseLighting in="noise" lightingColor="#f3d4b8" surfaceScale="1.15" result="lit">
              <feDistantLight azimuth="240" elevation="58" />
            </feDiffuseLighting>
          </filter>

          {/* Soft contact/elevation shadow for smartphone & banknotes */}
          <filter id="kbObjectShadow" x="-28%" y="-28%" width="156%" height="156%">
            <feDropShadow dx="0" dy="9" stdDeviation="7" floodColor="#1c1917" floodOpacity="0.2" />
          </filter>

          {/* Clip paths for pore texture overlays */}
          <clipPath id="kbLeftSkinClip">
            <path d="M102 166 C146 160 196 156 234 154 C250 153 268 155 280 163 C284 166 286 184 282 197 C278 204 268 206 254 206 C224 208 188 212 152 217 C130 220 114 222 104 223 Z" />
          </clipPath>
          <clipPath id="kbRightSkinClip">
            <path d="M618 166 C574 160 524 156 486 154 C470 153 452 155 440 163 C436 166 434 184 438 197 C442 204 452 206 466 206 C496 208 532 212 568 217 C590 220 606 222 616 223 Z" />
          </clipPath>

          {/* Multi-stop natural human skin gradients (consistent top-left studio key light) */}
          <linearGradient id="kbSkinLeftMain" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f5d1af" />
            <stop offset="38%" stopColor="#e5b389" />
            <stop offset="76%" stopColor="#c98e62" />
            <stop offset="100%" stopColor="#a76c44" />
          </linearGradient>
          <linearGradient id="kbSkinLeftMid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#dfb086" />
            <stop offset="55%" stopColor="#c68d62" />
            <stop offset="100%" stopColor="#9f6640" />
          </linearGradient>
          <linearGradient id="kbSkinLeftDeep" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#c99168" />
            <stop offset="100%" stopColor="#8d5533" />
          </linearGradient>

          <linearGradient id="kbSkinRightMain" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ecc29a" />
            <stop offset="40%" stopColor="#d7a176" />
            <stop offset="78%" stopColor="#b87c52" />
            <stop offset="100%" stopColor="#945b38" />
          </linearGradient>
          <linearGradient id="kbSkinRightMid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d49e74" />
            <stop offset="55%" stopColor="#b77d54" />
            <stop offset="100%" stopColor="#8d5736" />
          </linearGradient>
          <linearGradient id="kbSkinRightDeep" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#bd855d" />
            <stop offset="100%" stopColor="#7f4c2e" />
          </linearGradient>

          {/* Linen cuffs & tailored sleeves (brand colors kept strictly on clothing) */}
          <linearGradient id="kbSleeveSeller" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f97316" />
            <stop offset="58%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#b43c09" />
          </linearGradient>
          <linearGradient id="kbSleeveBuyer" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="58%" stopColor="#16a34a" />
            <stop offset="100%" stopColor="#146a34" />
          </linearGradient>
          <linearGradient id="kbCuffWhite" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#f5f0e8" />
            <stop offset="100%" stopColor="#ded6ca" />
          </linearGradient>

          {/* Smartphone OLED screen & banknote security foil */}
          <linearGradient id="kbPhoneOled" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#292524" />
            <stop offset="50%" stopColor="#1c1917" />
            <stop offset="100%" stopColor="#0c0a09" />
          </linearGradient>
          <linearGradient id="kbFoilStrip" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#dc2626" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#facc15" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#16a34a" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* Soft ambient lighting stage */}
        <circle cx="360" cy="182" r="205" fill="url(#kbStudioBackdrop)" />

        {/* Subtle arched trajectory guides showing true physical exchange arcs */}
        <path
          d="M196 130 Q360 66 524 130"
          stroke="#ea580c"
          strokeWidth="1.2"
          strokeOpacity="0.2"
          strokeDasharray="4 6"
          fill="none"
        />
        <path
          d="M524 246 Q360 302 196 246"
          stroke="#16a34a"
          strokeWidth="1.2"
          strokeOpacity="0.2"
          strokeDasharray="4 6"
          fill="none"
        />

        {/* Subtle Creation-of-Adam focal spark between almost-touching fingertips */}
        <g className="kb-cine-spark">
          <circle cx="360" cy="182" r="28" fill="#facc15" fillOpacity="0.18" />
          <circle cx="360" cy="182" r="11" fill="#ea580c" fillOpacity="0.24" />
          <circle cx="360" cy="182" r="3" fill="#eab308" />
        </g>

        {/* Left Seller Hand & Right Buyer Hand */}
        <SellerLeftHand />
        <BuyerRightHand />

        {/* Physically exchanging objects (always 100% opaque in frame; zero fade-pop) */}
        <SmartphoneObject />
        <BanknoteStack />
      </svg>

      {/* Subtle storytelling caption */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-stone-600 dark:text-stone-400">
        <span>One passes a pre-loved item. The other pays fairly.</span>
        <span className="font-semibold text-orange-600 dark:text-orange-400">
          Verified on Kena-Becha
        </span>
      </div>
    </div>
  );
}
