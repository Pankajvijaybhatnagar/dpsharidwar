"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/**
 * Illustrated Haridwar scene: Himalayan peaks, a rising sun, the temple on the
 * ghats, the school on the hills, the Ganga with floating diyas.
 */
export default function Landscape({
  className = "",
  parallax = true,
  showSun = true,
  compact = false,
  uid = "ls",
}: {
  className?: string;
  parallax?: boolean;
  showSun?: boolean;
  /** Crop away the sky so only the peaks, hills and river show. */
  compact?: boolean;
  uid?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const k = parallax ? 1 : 0;
  const sunY = useTransform(scrollYProgress, [0, 1], [0, 140 * k]);
  const farY = useTransform(scrollYProgress, [0, 1], [0, 70 * k]);
  const midY = useTransform(scrollYProgress, [0, 1], [0, 40 * k]);
  const nearY = useTransform(scrollYProgress, [0, 1], [0, 18 * k]);

  return (
    <div ref={ref} className={`pointer-events-none select-none ${className}`} aria-hidden>
      <svg viewBox={compact ? "0 180 1440 380" : "0 0 1440 560"} preserveAspectRatio="xMidYMax slice" className="h-full w-full">
        <defs>
          <radialGradient id={`${uid}-sun`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fff4d6" />
            <stop offset="0.45" stopColor="#e9be62" />
            <stop offset="1" stopColor="#c9602a" />
          </radialGradient>
          <radialGradient id={`${uid}-glow`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#e9be62" stopOpacity="0.55" />
            <stop offset="1" stopColor="#e9be62" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-river`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1a8a82" />
            <stop offset="1" stopColor="#0d5f5a" />
          </linearGradient>
          <linearGradient id={`${uid}-far`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9fb0d6" />
            <stop offset="1" stopColor="#cdd6ea" />
          </linearGradient>
        </defs>

        {/* Sun */}
        {showSun && (
          <motion.g style={{ y: sunY }}>
            <circle cx="720" cy="270" r="230" fill={`url(#${uid}-glow)`} />
            <motion.circle
              cx="720"
              cy="270"
              r="118"
              fill={`url(#${uid}-sun)`}
              initial={{ y: 120, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.g>
        )}

        {/* Birds */}
        <g fill="none" stroke="#213b6e" strokeWidth="2.4" strokeLinecap="round" opacity="0.55">
          <path d="M300 120 q 9 -9 18 0 q 9 -9 18 0" />
          <path d="M345 95 q 7 -7 14 0 q 7 -7 14 0" />
          <path d="M1080 140 q 9 -9 18 0 q 9 -9 18 0" />
          <path d="M1120 112 q 6 -6 12 0 q 6 -6 12 0" />
        </g>

        {/* Far Himalaya */}
        <motion.g style={{ y: farY }}>
          <path
            fill={`url(#${uid}-far)`}
            d="M0 330 L120 262 L210 300 L330 196 L450 284 L560 214 L690 300 L800 236 L930 306 L1060 222 L1180 290 L1300 204 L1440 276 L1440 560 L0 560 Z"
          />
          <g fill="#ffffff" opacity="0.9">
            <path d="M300 222 L330 196 L362 226 L346 218 L331 230 L316 217 Z" />
            <path d="M532 236 L560 214 L590 240 L574 233 L560 243 L546 232 Z" />
            <path d="M1032 244 L1060 222 L1090 248 L1074 240 L1060 251 L1046 240 Z" />
            <path d="M1272 228 L1300 204 L1330 230 L1314 223 L1300 234 L1286 222 Z" />
          </g>
        </motion.g>

        {/* Mid hills with temple and school */}
        <motion.g style={{ y: midY }}>
          <path fill="#4a62a0" d="M0 392 C 180 330, 300 352, 460 376 C 620 400, 760 330, 920 352 C 1080 374, 1240 326, 1440 362 L1440 560 L0 560 Z" />
          {/* Temple */}
          <g fill="#2a3f73">
            <path d="M262 372 L262 334 Q 282 268 302 334 L302 372 Z" />
            <path d="M236 372 L236 348 Q 249 318 262 348 L262 372 Z" />
            <path d="M302 372 L302 348 Q 315 318 328 348 L328 372 Z" />
            <rect x="280" y="252" width="3" height="26" />
          </g>
          <path d="M283 252 L306 259 L283 266 Z" fill="#c9602a" />
          {/* School */}
          <g transform="translate(1088 300)">
            <rect x="0" y="22" width="150" height="58" rx="3" fill="#faf8f4" />
            <path d="M-8 24 L75 -6 L158 24 Z" fill="#c9602a" />
            <rect x="62" y="44" width="26" height="36" rx="2" fill="#2a3f73" />
            {[12, 34, 104, 126].map((x) => (
              <rect key={x} x={x} y="38" width="14" height="14" rx="2" fill="#e9be62" />
            ))}
            <rect x="73" y="-40" width="3" height="36" fill="#213b6e" />
            <path d="M76 -40 L102 -32 L76 -24 Z" fill="#e9be62">
              <animateTransform attributeName="transform" type="skewY" values="0;6;0;-4;0" dur="3s" repeatCount="indefinite" />
            </path>
          </g>
        </motion.g>

        {/* Near green hills & trees */}
        <motion.g style={{ y: nearY }}>
          <path fill="#2e7a62" d="M0 452 C 200 412, 400 432, 600 446 C 800 460, 1000 420, 1200 436 C 1320 446, 1400 432, 1440 436 L1440 560 L0 560 Z" />
          <g fill="#22604c">
            {[
              [40, 432], [78, 426], [470, 432], [520, 440], [870, 438], [910, 432], [1350, 426], [1392, 430], [1020, 428],
            ].map(([x, y]) => (
              <g key={`${x}-${y}`}>
                <rect x={x - 2} y={y} width="4" height="16" fill="#1a4a3b" />
                <circle cx={x} cy={y - 6} r="16" />
                <circle cx={x - 9} cy={y + 2} r="11" />
                <circle cx={x + 9} cy={y + 2} r="11" />
              </g>
            ))}
          </g>
        </motion.g>

        {/* Ganga */}
        <path fill={`url(#${uid}-river)`} d="M0 486 C 300 466, 600 506, 900 488 C 1100 476, 1300 492, 1440 482 L1440 560 L0 560 Z" />
        <g className="animate-wave" style={{ transformBox: "fill-box" }}>
          {Array.from({ length: 18 }, (_, i) => (
            <path
              key={i}
              d={`M${i * 160 + 20} ${508 + (i % 3) * 14} q 20 -8 40 0`}
              stroke="#ffffff"
              strokeOpacity="0.55"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />
          ))}
        </g>

        {/* Ghat steps */}
        <g fill="#e8d3ad">
          <path d="M0 470 L230 470 L250 486 L0 486 Z" />
          <path d="M0 486 L260 486 L280 502 L0 502 Z" fill="#dcc196" />
          <path d="M0 502 L290 502 L310 518 L0 518 Z" fill="#cfb07f" />
        </g>

        {/* Floating diyas */}
        {[
          [430, 520, "0s"], [640, 530, "1.2s"], [820, 512, "0.6s"], [1210, 524, "1.8s"],
        ].map(([x, y, d]) => (
          <g key={`${x}`} transform={`translate(${x} ${y})`}>
            <g className="animate-bob" style={{ animationDelay: d as string, transformBox: "fill-box", transformOrigin: "center" }}>
              <path d="M-14 0 Q 0 12 14 0 Z" fill="#8a3a14" />
              <path d="M0 -14 C 6 -6, 5 -1, 0 1 C -5 -1, -6 -6, 0 -14 Z" fill="#e9be62" />
              <circle cx="0" cy="-6" r="10" fill="#e9be62" opacity="0.25" />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}
