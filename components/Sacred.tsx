// Sacred ornaments used across the site: Om, lotus, mandala, diya, toran,
// dividers, corner filigree, falling petals and shloka blocks.
// All are plain SVG/markup, so they render on the server.

import type { CSSProperties, ReactNode } from "react";

/** The sacred syllable, set in the Sanskrit typeface. */
export function Om({ className = "" }: { className?: string }) {
  return (
    <span className={`font-deva leading-none ${className}`} aria-hidden>
      ॐ
    </span>
  );
}

/** A blooming lotus, drawn in currentColor with layered petals. */
export function Lotus({ className = "h-6 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 42" className={className} fill="currentColor" aria-hidden>
      <path opacity="0.55" d="M32 37C18 37 8 31 2 20c12 0 24 6 30 17ZM32 37c14 0 24-6 30-17-12 0-24 6-30 17Z" />
      <path opacity="0.8" d="M32 37C21 33 15 22 17 9c9 6 14 16 15 28ZM32 37c11-4 17-15 15-28-9 6-14 16-15 28Z" />
      <path d="M32 3c6 10 7 23 0 34-7-11-6-24 0-34Z" />
      <path opacity="0.6" d="M14 40c12 2.5 24 2.5 36 0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Fine line mandala, used as a quiet background ornament. */
export function Mandala({ className = "", strokeWidth = 0.6 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="-100 -100 200 200" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} aria-hidden>
      <circle r="97" />
      <circle r="93" strokeDasharray="1 3" />
      {Array.from({ length: 24 }, (_, i) => (
        <path key={`a${i}`} transform={`rotate(${i * 15})`} d="M0 -92C7 -82 7 -70 0 -62C-7 -70 -7 -82 0 -92Z" />
      ))}
      {Array.from({ length: 24 }, (_, i) => (
        <circle key={`d${i}`} transform={`rotate(${i * 15 + 7.5})`} cx="0" cy="-80" r="1.6" fill="currentColor" stroke="none" />
      ))}
      <circle r="60" />
      {Array.from({ length: 16 }, (_, i) => (
        <path key={`b${i}`} transform={`rotate(${i * 22.5})`} d="M0 -58C10 -46 10 -34 0 -26C-10 -34 -10 -46 0 -58Z" />
      ))}
      {Array.from({ length: 16 }, (_, i) => (
        <path key={`b2${i}`} transform={`rotate(${i * 22.5})`} d="M0 -52C5 -45 5 -38 0 -33C-5 -38 -5 -45 0 -52Z" />
      ))}
      <circle r="24" />
      {Array.from({ length: 8 }, (_, i) => (
        <path key={`c${i}`} transform={`rotate(${i * 45})`} d="M0 -22C6 -15 6 -9 0 -5C-6 -9 -6 -15 0 -22Z" />
      ))}
      <circle r="4" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** A clay diya with a living flame. */
export function Diya({ className = "h-12 w-10", lit = true }: { className?: string; lit?: boolean }) {
  return (
    <svg viewBox="0 0 60 70" className={className} aria-hidden>
      {lit && (
        <>
          <circle cx="30" cy="26" r="20" fill="#f6b73c" opacity="0.28" className="animate-glow" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
          <g className="animate-flicker" style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}>
            <path d="M30 4C39 17 38 29 30 34C22 29 21 17 30 4Z" fill="#f59e2b" />
            <path d="M30 14C35 21 34 29 30 32C26 29 25 21 30 14Z" fill="#fde68a" />
          </g>
        </>
      )}
      <path d="M4 40Q30 37 56 40Q52 60 30 62Q8 60 4 40Z" fill="#a8401f" />
      <path d="M4 40Q30 46 56 40" fill="none" stroke="#e2711d" strokeWidth="3" strokeLinecap="round" />
      <path d="M12 50Q30 56 48 50" fill="none" stroke="#ecc86e" strokeWidth="1.6" strokeDasharray="2 3" strokeLinecap="round" />
      <ellipse cx="30" cy="39.5" rx="7" ry="2.2" fill="#5a1d10" />
    </svg>
  );
}

/** Ornamental rule: line, diamond, lotus, diamond, line. */
export function Divider({ className = "w-56 text-gold-500" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 26" className={className} fill="none" aria-hidden>
      <path d="M0 13H86M154 13H240" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <path d="M40 13H86M154 13H200" stroke="currentColor" strokeWidth="2" opacity="0.9" />
      <path d="M92 13l5-5 5 5-5 5zM138 13l5-5 5 5-5 5z" fill="currentColor" />
      <g fill="currentColor" transform="translate(104 2)">
        <path opacity="0.6" d="M16 20C9 20 4 17 1 11c6 0 12 3 15 9ZM16 20c7 0 12-3 15-9-6 0-12 3-15 9Z" />
        <path opacity="0.85" d="M16 20C10.5 18 7.5 12.5 8.5 6c4.5 3 7 8 7.5 14ZM16 20c5.5-2 8.5-7.5 7.5-14-4.5 3-7 8-7.5 14Z" />
        <path d="M16 2c3 5 3.5 11.5 0 18-3.5-6.5-3-13 0-18Z" />
      </g>
    </svg>
  );
}

/** Gold filigree in the four corners of a framed panel. Parent must be `relative`. */
export function Corners({ className = "text-gold-400/70", size = "h-10 w-10" }: { className?: string; size?: string }) {
  const corner = (
    <svg viewBox="0 0 40 40" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
      <path d="M2 38V12Q2 2 12 2H38" />
      <path d="M8 38V15Q8 8 15 8H38" opacity="0.55" />
      <path d="M14 14c4-4 9-4 12 0-4 2-8 2-12 0Z" fill="currentColor" stroke="none" opacity="0.8" />
      <circle cx="2" cy="38" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="38" cy="2" r="1.8" fill="currentColor" stroke="none" />
    </svg>
  );
  const pos = ["left-3 top-3", "right-3 top-3 -scale-x-100", "bottom-3 left-3 -scale-y-100", "bottom-3 right-3 -scale-100"];
  return (
    <>
      {pos.map((p) => (
        <span key={p} className={`pointer-events-none absolute ${p} ${size} ${className}`}>{corner}</span>
      ))}
    </>
  );
}

/**
 * Marigold and mango-leaf toran, the festive garland hung over doorways.
 * Drawn at a fixed scale and centred, so it simply crops on narrow screens.
 */
export function Toran({ className = "" }: { className?: string }) {
  const W = 120;
  const swags = 18;
  const flowers: { x: number; y: number; k: number }[] = [];
  for (let s = 0; s < swags; s++) {
    for (let j = 0; j <= 8; j++) {
      const t = j / 8;
      // Quadratic bezier from (x0,4) via (x0+60, 52) to (x0+120, 4)
      const x0 = s * W;
      const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * (x0 + W / 2) + t * t * (x0 + W);
      const y = (1 - t) ** 2 * 4 + 2 * (1 - t) * t * 52 + t * t * 4;
      flowers.push({ x, y, k: s * 9 + j });
    }
  }
  const width = swags * W;
  return (
    <div className={`pointer-events-none overflow-hidden ${className}`} aria-hidden>
      <svg width={width} height="96" viewBox={`0 0 ${width} 96`} className="relative left-1/2 block max-w-none -translate-x-1/2">
        <path d={`M0 3H${width}`} stroke="#7a3b1c" strokeWidth="2" />
        {Array.from({ length: swags + 1 }, (_, s) => (
          <g key={`l${s}`} transform={`translate(${s * W} 4)`}>
            {/* mango leaves */}
            <path d="M0 0C-9 12 -9 28 0 40C9 28 9 12 0 0Z" fill="#4f7a3c" />
            <path d="M0 2V38" stroke="#2f5224" strokeWidth="1" />
            <path d="M-2 0C-16 8 -20 22 -14 34C-6 26 -2 14 -2 0Z" fill="#5f8c45" opacity="0.9" />
            <path d="M2 0C16 8 20 22 14 34C6 26 2 14 2 0Z" fill="#5f8c45" opacity="0.9" />
            {/* hanging marigold string */}
            {s % 2 === 0 &&
              [48, 60, 72].map((y, i) => (
                <g key={y}>
                  <circle cx="0" cy={y} r={6 - i * 0.6} fill={i % 2 ? "#f6b93b" : "#ef7d1a"} />
                  <circle cx="0" cy={y} r={2.2} fill="#c2531a" opacity="0.6" />
                </g>
              ))}
          </g>
        ))}
        {flowers.map((f) => (
          <g key={f.k}>
            <circle cx={f.x} cy={f.y} r="6.5" fill={f.k % 2 ? "#f6b93b" : "#ef7d1a"} />
            <circle cx={f.x} cy={f.y} r="6.5" fill="none" stroke="#c2531a" strokeOpacity="0.35" strokeDasharray="1.5 1.5" />
            <circle cx={f.x} cy={f.y} r="2" fill="#a8401f" opacity="0.55" />
          </g>
        ))}
      </svg>
    </div>
  );
}

const PETALS = [
  { l: 4, d: 0, t: 16, s: 14, c: "#ef7d1a" },
  { l: 12, d: 6, t: 19, s: 10, c: "#f6b93b" },
  { l: 21, d: 2.5, t: 14, s: 12, c: "#e48aa4" },
  { l: 30, d: 9, t: 18, s: 9, c: "#ef7d1a" },
  { l: 38, d: 4, t: 21, s: 13, c: "#f6b93b" },
  { l: 47, d: 11, t: 15, s: 10, c: "#ef7d1a" },
  { l: 55, d: 1, t: 20, s: 12, c: "#e48aa4" },
  { l: 63, d: 7.5, t: 17, s: 14, c: "#f6b93b" },
  { l: 71, d: 3.5, t: 22, s: 9, c: "#ef7d1a" },
  { l: 79, d: 12, t: 16, s: 11, c: "#f6b93b" },
  { l: 87, d: 5, t: 19, s: 13, c: "#e48aa4" },
  { l: 95, d: 8.5, t: 15, s: 10, c: "#ef7d1a" },
];

/** Marigold and lotus petals drifting down a section. Parent must be `relative`. */
export function Petals({ className = "", count = PETALS.length }: { className?: string; count?: number }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {PETALS.slice(0, count).map((p, i) => (
        <span
          key={i}
          className="absolute top-0 block animate-petal"
          style={{ left: `${p.l}%`, animationDelay: `${p.d}s`, animationDuration: `${p.t}s`, width: p.s, height: p.s * 1.5 } as CSSProperties}
        >
          <svg viewBox="0 0 10 15" className="h-full w-full" aria-hidden>
            <path d="M5 0C9 4 9.5 10 5 15C0.5 10 1 4 5 0Z" fill={p.c} opacity="0.85" />
            <path d="M5 2V13" stroke="#000" strokeOpacity="0.12" strokeWidth="0.6" />
          </svg>
        </span>
      ))}
    </div>
  );
}

/** A shloka set in Devanagari with its transliteration-free English meaning. */
export function Shloka({
  lines,
  meaning,
  source,
  light = false,
  className = "",
}: {
  lines: string[];
  meaning: ReactNode;
  source?: string;
  light?: boolean;
  className?: string;
}) {
  return (
    <figure className={`text-center ${className}`}>
      <blockquote className={`font-deva text-2xl leading-[1.7] sm:text-3xl ${light ? "text-gold-300" : "text-maroon-800"}`}>
        {lines.map((l) => (
          <span key={l} className="block">{l}</span>
        ))}
      </blockquote>
      <Divider className={`mx-auto mt-6 w-48 ${light ? "text-gold-400/70" : "text-gold-500"}`} />
      <figcaption className={`mx-auto mt-5 max-w-2xl font-serif text-xl italic leading-relaxed sm:text-2xl ${light ? "text-white/80" : "text-muted"}`}>
        {meaning}
        {source && (
          <span className={`mt-3 block font-cinzel text-xs not-italic tracking-[0.25em] ${light ? "text-gold-400" : "text-saffron-600"}`}>
            {source}
          </span>
        )}
      </figcaption>
    </figure>
  );
}

/** Temple-town skyline: shikharas, a mandap and ghats, filled in currentColor. */
export function TempleSkyline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 140" preserveAspectRatio="none" className={className} fill="currentColor" aria-hidden>
      <path d="M0 140V112H70V100H120V112H150V96Q165 86 180 96V112H232L236 78Q250 40 268 24Q286 40 300 78L304 112H380V104H440V112H470V90Q490 74 510 90V112H560V100H620V112H690V108H730V112H800V98Q815 88 830 98V112H880V104H930L934 70Q950 30 970 14Q990 30 1006 70L1010 104H1060V112H1110V92Q1130 76 1150 92V112H1200V100H1250V112H1300V96Q1312 88 1324 96V112H1440V140Z" />
      {/* amalaka finials */}
      <circle cx="268" cy="22" r="5" />
      <circle cx="970" cy="12" r="5" />
      <path d="M267 18V4h2v14zM969 8V0h2v8z" />
      {/* small domes */}
      <circle cx="165" cy="88" r="3" />
      <circle cx="490" cy="72" r="3" />
      <circle cx="1130" cy="74" r="3" />
    </svg>
  );
}

/** Border strip repeating the four diamond panels of the school emblem. */
export function EmblemBand({ className = "" }: { className?: string }) {
  return <div className={`band-emblem w-full ${className}`} aria-hidden />;
}

/**
 * The four panels of the emblem (Sun, Conch, Lamp, Lotus) as a diamond,
 * drawn in the emblem's own colours. Used as a section ornament.
 */
export function EmblemDiamond({ className = "h-16 w-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <g transform="rotate(45 50 50)">
        <rect x="14" y="14" width="35" height="35" fill="#ffffff" stroke="#1d1416" strokeWidth="2" />
        <rect x="51" y="14" width="35" height="35" fill="#2394b3" stroke="#1d1416" strokeWidth="2" />
        <rect x="14" y="51" width="35" height="35" fill="#b81f2b" stroke="#1d1416" strokeWidth="2" />
        <rect x="51" y="51" width="35" height="35" fill="#1d1416" stroke="#1d1416" strokeWidth="2" />
      </g>
      <circle cx="50" cy="25" r="7" fill="#ec7a1c" />
      <g stroke="#f2c20f" strokeWidth="1.6">
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1="50" y1="25" x2={50 + 11 * Math.cos((i * Math.PI) / 6)} y2={25 + 11 * Math.sin((i * Math.PI) / 6)} />
        ))}
      </g>
      <circle cx="50" cy="25" r="5.5" fill="#f2c20f" />
      <path d="M75 52c3-6 3-10 0-14-3 4-3 8 0 14zM75 52c-5-1-8-4-9-9 5 1 8 4 9 9zM75 52c5-1 8-4 9-9-5 1-8 4-9 9z" fill="#ec7a1c" />
      <path d="M50 80c-6 0-9-3-10-6h20c-1 3-4 6-10 6z" fill="#f59b45" />
      <path d="M50 66c2 3 2 5 0 7-2-2-2-4 0-7z" fill="#f2c20f" />
      <path d="M22 50c3-5 10-6 13-2-1 4-7 6-13 2z" fill="#fffaf0" stroke="#5f4f49" strokeWidth="0.8" />
    </svg>
  );
}
