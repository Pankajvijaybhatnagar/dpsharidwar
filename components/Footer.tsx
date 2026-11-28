import Link from "next/link";
import { ArrowUpRight, LogIn, Mail, MapPin, Phone } from "lucide-react";
import Emblem from "./Emblem";
import { Sparkle } from "./Doodles";
import { site, telHref } from "@/lib/site";

const columns = [
  {
    title: "Discover",
    links: [
      { label: "About Us", href: "/about" },
      { label: "School Motto", href: "/about/motto" },
      { label: "Vision & Mission", href: "/about/vision-mission" },
      { label: "The Logo", href: "/about/logo" },
      { label: "Infrastructure", href: "/infrastructure" },
      { label: "Committees", href: "/about/committees" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Admissions", href: "/admissions" },
      { label: "Academics", href: "/academics" },
      { label: "Senior Secondary", href: "/academics/secondary" },
      { label: "Parent Zone", href: "/parents" },
      { label: "Student Zone", href: "/students" },
      { label: "Downloads", href: "/downloads" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      {/* Mountain edge */}
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute -top-px left-0 h-16 w-full text-cream-50 sm:h-20" aria-hidden>
        <path fill="currentColor" d="M0 0 L1440 0 L1440 40 L1320 72 L1220 34 L1100 80 L960 30 L840 66 L720 22 L600 70 L480 36 L360 78 L240 30 L120 64 L0 32 Z" />
      </svg>
      <div className="absolute inset-0 bg-grain opacity-50" />

      <div className="container-x relative pt-32">
        {/* Big call-out */}
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold-400">Visit our campus</span>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">
              Ambition, guided by <span className="italic text-gold-400">values</span>.
            </h2>
          </div>
          <a
            href={site.links.onlineAdmission}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid h-36 w-36 shrink-0 place-items-center rounded-full border border-gold-400/60 text-center font-display text-lg font-bold leading-tight text-gold-400 transition hover:scale-105 hover:bg-gold-400 hover:text-navy-950"
          >
            <span>
              Apply<br />Online
              <ArrowUpRight className="mx-auto mt-1 h-6 w-6 transition group-hover:rotate-45" />
            </span>
          </a>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <div className="flex items-center gap-3">
              <Emblem className="h-16 w-16" uid="ftr" />
              <div>
                <div className="font-display text-2xl font-extrabold">Haridwar DPS</div>
                <div className="font-hand text-lg text-gold-400">{site.motto}</div>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              A CBSE-affiliated school under the aegis of {site.trust}, nurturing knowledge, values and
              self-confidence in the sacred land of Haridwar.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full bg-white/10 px-3 py-1.5 text-gold-400">CBSE Aff. No. {site.cbse.affiliation}</span>
              <span className="rounded-full bg-white/10 px-3 py-1.5 text-gold-400">School Code {site.cbse.schoolCode}</span>
            </div>
          </div>

          {columns.map((c) => (
            <div key={c.title}>
              <h3 className="font-display text-lg font-bold text-gold-400">{c.title}</h3>
              <ul className="mt-5 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-white/65 transition hover:pl-1 hover:text-white">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-display text-lg font-bold text-gold-400">Reach Us</h3>
            <ul className="mt-5 space-y-4 text-sm text-white/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron-400" />
                <span>{site.address.line1}, {site.address.line2}, {site.address.state}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-saffron-400" />
                <span className="flex flex-col">
                  {site.phones.map((p) => <a key={p} href={telHref(p)} className="hover:text-white">{p}</a>)}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-saffron-400" />
                <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
              </li>
              <li className="flex gap-3">
                <LogIn className="mt-0.5 h-4 w-4 shrink-0 text-saffron-400" />
                <a href={site.links.erpLogin} target="_blank" rel="noopener noreferrer" className="hover:text-white">Parent / Staff ERP Login</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Giant motto */}
      <div className="relative select-none overflow-hidden border-t border-white/10 py-6" aria-hidden>
        <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap font-display text-7xl font-extrabold uppercase tracking-tight text-white/[0.07] sm:text-9xl">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="flex items-center gap-10">
              Service Before Self <Sparkle className="h-12 w-12 text-saffron-500/40 sm:h-16 sm:w-16" />
            </span>
          ))}
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/45 sm:flex-row">
          <span>© Haridwar DPS, Pherupur. All rights reserved.</span>
          <span>Under the aegis of {site.trust}</span>
        </div>
      </div>
    </footer>
  );
}
