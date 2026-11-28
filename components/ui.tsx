import Link from "next/link";
import Image from "next/image";
import type { Photo } from "@/lib/photos";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronRight, Info } from "lucide-react";
import Reveal from "./Reveal";
import Landscape from "./Landscape";

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] ${
        light ? "text-gold-400" : "text-saffron-600"
      }`}
    >
      <span className={`h-px w-8 ${light ? "bg-gold-400" : "bg-saffron-500"}`} />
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
        className={`mt-5 font-display text-4xl font-bold leading-[1.02] tracking-tight text-balance sm:text-5xl lg:text-6xl ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/70" : "text-muted"} ${center ? "mx-auto max-w-2xl" : ""}`}>
          {text}
        </p>
      )}
    </Reveal>
  );
}

const btn = {
  primary:
    "bg-navy-900 text-white shadow-lg shadow-navy-900/20 hover:bg-saffron-500 hover:shadow-saffron-500/25 hover:-translate-y-0.5",
  outline:
    "border border-navy-900/25 bg-white text-navy-900 hover:border-navy-900 hover:-translate-y-0.5",
  sun:
    "bg-gold-400 text-navy-950 shadow-lg shadow-gold-500/20 hover:bg-white hover:-translate-y-0.5",
  light: "border-2 border-white/40 bg-white/5 text-white backdrop-blur hover:bg-white hover:text-navy-900",
  ghost: "bg-white text-navy-900 shadow-lg hover:bg-gold-400",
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
  const cls = `group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[0.95rem] font-semibold transition-all duration-200 ${btn[variant]}`;
  const inner = (
    <>
      {children}
      {external ? (
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      ) : (
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      )}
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
    <section className="relative overflow-hidden bg-sunrise pt-36 sm:pt-40">
      <div className="absolute inset-0 bg-dots opacity-60" />
      <div className="container-x relative z-10 text-center">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center justify-center gap-1 text-sm font-medium text-navy-700/70">
          <Link href="/" className="hover:text-saffron-600">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5" />
              {c.href ? <Link href={c.href} className="hover:text-saffron-600">{c.label}</Link> : <span className="text-navy-900">{c.label}</span>}
            </span>
          ))}
        </nav>
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mx-auto mt-5 max-w-4xl font-display text-5xl font-bold leading-[1] tracking-tight text-navy-900 text-balance sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <span className="mx-auto mt-6 block h-1 w-16 rounded-full bg-gradient-to-r from-gold-400 to-saffron-500" />
          {text && <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-navy-700/80">{text}</p>}
        </Reveal>
      </div>
      {image && (
        <Reveal className="container-x relative z-10 mt-12" y={40}>
          <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] shadow-2xl shadow-navy-900/25 ring-4 ring-white sm:aspect-[21/8] sm:rounded-[2.5rem]">
            <Image src={image.src} alt={image.alt} fill preload sizes="(min-width: 1280px) 1280px, 100vw" className="animate-kenburns object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/30 to-transparent" />
          </div>
        </Reveal>
      )}
      <Landscape
        className={`relative aspect-[1440/380] min-h-36 w-full ${image ? "-mt-24 sm:-mt-40" : "mt-8"}`}
        parallax={false}
        showSun={false}
        compact
        uid="ph"
      />
    </section>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return (
    <div className="flex gap-3 rounded-2xl border-2 border-dashed border-gold-500/50 bg-gold-200/40 p-5 text-sm leading-relaxed text-navy-800">
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-500" />
      <div>{children}</div>
    </div>
  );
}

const dotColors = ["bg-saffron-500", "bg-ganga-500", "bg-plum-500", "bg-gold-400"];

export function CheckList({ items, numbered = false }: { items: readonly string[]; numbered?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <Reveal key={item} delay={i * 0.04} y={14}>
          <li className="group flex gap-4 rounded-2xl border border-cream-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-navy-900/30 hover:shadow-xl hover:shadow-navy-900/10">
            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${dotColors[i % 4]} text-sm font-bold text-white`}>
              {numbered ? i + 1 : <Check className="h-4 w-4" strokeWidth={3} />}
            </span>
            <span className="pt-1.5 leading-relaxed text-ink">{item}</span>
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
        <div className="relative overflow-hidden rounded-[2.5rem] bg-navy-900 px-6 pb-0 pt-16 text-center text-white sm:px-12 sm:pt-20">
          <div className="absolute inset-0 bg-grain" />
          <div className="absolute left-1/2 top-full h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mandala animate-spin-slow" />
          <div className="absolute left-1/2 top-full h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-t from-saffron-500 via-gold-400 to-gold-200 opacity-90 blur-[2px]" />
          <div className="relative pb-44 sm:pb-48">
            <Eyebrow light>Admissions Open</Eyebrow>
            <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.02] tracking-tight text-balance sm:text-6xl">
              The next chapter <span className="italic text-gold-400">begins here</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-white/70">
              Admissions are open up to Class XI, including Senior Secondary streams. Take the next step towards
              board-exam success and a confident future.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Button href="https://dpspherupur.admissionpedia.com" variant="sun" external>Apply Online</Button>
              <Button href="/academics/secondary" variant="light">Explore Senior Secondary</Button>
            </div>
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
