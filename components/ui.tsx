import Link from "next/link";
import Image from "next/image";
import type { Photo } from "@/lib/photos";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import { Corners, Diya, Divider, EmblemBand, Lotus, Mandala, Om, Toran } from "./Sacred";

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-cinzel text-[0.72rem] font-bold uppercase tracking-[0.26em] ${
        light ? "text-gold-300" : "text-saffron-600"
      }`}
    >
      <Lotus className={`h-3.5 w-6 ${light ? "text-gold-400" : "text-saffron-500"}`} />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  light = false,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2
        className={`mt-3 font-display text-4xl font-bold leading-[1.08] text-balance sm:text-5xl ${
          light ? "text-sandal-50" : "text-maroon-800"
        }`}
      >
        {title}
      </h2>
      <Divider className={`mt-4 w-44 ${center ? "mx-auto" : "-ml-1"} ${light ? "text-gold-400" : "text-gold-500"}`} />
      {text && (
        <p className={`mt-4 text-lg leading-relaxed ${light ? "text-white/75" : "text-muted"} ${center ? "mx-auto max-w-2xl" : ""}`}>
          {text}
        </p>
      )}
    </Reveal>
  );
}

const btn = {
  primary: "border-maroon-700 bg-maroon-700 text-white hover:border-maroon-800 hover:bg-maroon-800",
  outline: "border-maroon-700 bg-transparent text-maroon-700 hover:bg-maroon-700 hover:text-white",
  sun: "border-gold-400 bg-gold-400 text-maroon-950 hover:border-white hover:bg-white",
  light: "border-white/70 bg-transparent text-white hover:bg-white hover:text-maroon-800",
  ghost: "border-white bg-white text-maroon-800 hover:border-gold-400 hover:bg-gold-400",
} as const;

export function Button({
  href,
  children,
  variant = "primary",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof btn;
  external?: boolean;
}) {
  const cls = `group inline-flex items-center gap-2 rounded-sm border-2 px-6 py-3 text-[0.95rem] font-semibold transition-colors duration-200 ${btn[variant]}`;
  const inner = (
    <>
      {children}
      {external ? <ArrowUpRight className="h-4 w-4" /> : <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  crumbs = [],
  image,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  crumbs?: { label: string; href?: string }[];
  /** Optional banner photo shown below the heading, over the landscape. */
  image?: Photo;
}) {
  return (
    <section className="relative overflow-hidden bg-sunrise pt-12 sm:pt-16">
      <div className="absolute inset-0 bg-jali opacity-60" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[36rem] w-[36rem] -translate-x-1/2 text-gold-500/20">
        <Mandala className="h-full w-full" />
      </div>
      <div className="container-x relative z-10 text-center">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center justify-center gap-1 text-sm text-maroon-700/80">
          <Link href="/" className="hover:text-saffron-600">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5" />
              {c.href ? <Link href={c.href} className="hover:text-saffron-600">{c.label}</Link> : <span className="font-semibold text-maroon-800">{c.label}</span>}
            </span>
          ))}
        </nav>
        <Reveal>
          <Om className="mx-auto mb-2 block text-4xl text-saffron-600" />
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mx-auto mt-4 max-w-4xl font-display text-5xl font-bold leading-[1.02] text-maroon-800 text-balance sm:text-6xl">
            {title}
          </h1>
          <Divider className="mx-auto mt-5 w-56 text-gold-500" />
          {text && <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-maroon-900/80">{text}</p>}
        </Reveal>
      </div>
      {image && (
        <Reveal className="container-x relative z-10 mt-10" y={30}>
          <div className="arch relative mx-auto max-w-6xl border-4 border-double border-gold-500 bg-gold-400 p-1.5 shadow-xl shadow-maroon-900/20">
            <div className="arch relative aspect-[16/9] overflow-hidden bg-maroon-900 sm:aspect-[21/8]">
              <Image src={image.src} alt={image.alt} fill preload sizes="(min-width: 1280px) 1152px, 100vw" className="object-cover" />
            </div>
          </div>
        </Reveal>
      )}
      {/* Lamps at the foot of the header */}
      <div className="relative z-10 flex items-end justify-center gap-5 pb-8 pt-10 sm:gap-8">
        <Diya className="h-11 w-9" />
        <Lotus className="h-6 w-10 text-saffron-500" />
        <Diya className="h-14 w-12" />
        <Lotus className="h-6 w-10 text-saffron-500" />
        <Diya className="h-11 w-9" />
      </div>
      <EmblemBand />
    </section>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return (
    <div className="flex gap-4 border border-gold-500/50 border-l-4 border-l-saffron-500 bg-gold-200/40 p-5 text-sm leading-relaxed text-maroon-900">
      <Lotus className="mt-0.5 h-5 w-8 shrink-0 text-saffron-500" />
      <div>{children}</div>
    </div>
  );
}

const dotColors = ["bg-maroon-600", "bg-saffron-500", "bg-ganga-500", "bg-ink"];

export function CheckList({ items, numbered = false }: { items: readonly string[]; numbered?: boolean }) {
  return (
    <ul className="divide-y divide-sandal-200 border-y border-sandal-200">
      {items.map((item, i) => (
        <Reveal key={item} delay={i * 0.03} y={10}>
          <li className="flex gap-4 py-4">
            <span className={`mt-0.5 grid h-8 w-8 shrink-0 rotate-45 place-items-center ${dotColors[i % 4]} text-white`}>
              <span className="-rotate-45 font-display text-base font-bold">{numbered ? i + 1 : "✦"}</span>
            </span>
            <span className="pt-1 leading-relaxed text-ink">{item}</span>
          </li>
        </Reveal>
      ))}
    </ul>
  );
}

export function CtaBand() {
  return (
    <section className="container-x py-20">
      <Reveal>
        <div className="relative overflow-hidden border-4 border-double border-gold-400 bg-maroon-800 px-6 pb-0 pt-24 text-center text-white sm:px-12 sm:pt-28">
          <div className="absolute inset-0 bg-jali-dark" />
          <Toran className="absolute inset-x-0 top-0" />
          <Corners className="text-gold-400/70" size="h-12 w-12" />
          <div className="absolute left-1/2 top-full h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 text-gold-300/25">
            <Mandala className="h-full w-full" />
          </div>
          <div className="absolute left-1/2 top-full h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-t from-saffron-500 via-gold-400 to-gold-200" />
          <div className="relative pb-44 sm:pb-48">
            <Eyebrow light>Admissions Open</Eyebrow>
            <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.05] text-balance sm:text-6xl">
              The next chapter <span className="italic text-gold-300">begins here</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-white/80">
              Admissions are open up to Class XI, including Senior Secondary streams. Take the next step towards
              board-exam success and a confident future.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="https://dpspherupur.admissionpedia.com" variant="sun" external>Apply Online</Button>
              <Button href="/academics/secondary" variant="light">Explore Senior Secondary</Button>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-3 flex items-end justify-between px-6 sm:px-16 lg:px-28">
            {[0, 1, 2, 3].map((i) => (
              <Diya key={i} className={`${i === 0 || i === 3 ? "hidden sm:block" : ""} h-12 w-10 sm:h-14 sm:w-12`} />
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/** Kept for backwards compatibility; renders a soft wave edge. */
export function Wave({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden ${className}`} aria-hidden>
      <svg viewBox="0 0 2880 80" preserveAspectRatio="none" className="h-12 w-[200%] animate-wave sm:h-16">
        <path fill="currentColor" d="M0 40 C 240 80, 480 0, 720 40 C 960 80, 1200 0, 1440 40 C 1680 80, 1920 0, 2160 40 C 2400 80, 2640 0, 2880 40 L 2880 80 L 0 80 Z" />
      </svg>
    </div>
  );
}
