"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, LogIn, Mail, Phone, X } from "lucide-react";
import Emblem from "./Emblem";
import { nav, site, telHref } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setOpenGroup(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href?: string, items?: { href: string }[]) => {
    if (href) return href === "/" ? pathname === "/" : pathname.startsWith(href);
    return items?.some((i) => pathname.startsWith(i.href.split("#")[0])) ?? false;
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border bg-white/90 pl-2 pr-2 backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? "h-16 border-navy-900/10 shadow-xl shadow-navy-900/10"
            : "h-[4.5rem] border-white/70 shadow-lg shadow-navy-900/5"
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5 pl-1" aria-label="Haridwar DPS home">
          <Emblem className={`shrink-0 transition-all ${scrolled ? "h-11 w-11" : "h-12 w-12"}`} uid="hdr" />
          <div className="leading-none">
            <div className="font-display text-lg font-extrabold tracking-tight text-navy-900 sm:text-xl">Haridwar DPS</div>
            <div className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-saffron-600">Pherupur · Haridwar</div>
          </div>
        </Link>

        <nav className="hidden items-center xl:flex" aria-label="Main">
          {nav.map((g) =>
            g.items ? (
              <div key={g.label} className="group relative">
                <button
                  className={`flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.92rem] font-semibold transition hover:bg-cream-100 ${
                    isActive(undefined, g.items) ? "text-saffron-600" : "text-navy-900"
                  }`}
                  aria-haspopup="true"
                >
                  {g.label}
                  <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" />
                </button>
                <div className="invisible absolute left-1/2 top-full w-80 -translate-x-1/2 translate-y-3 pt-4 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="overflow-hidden rounded-2xl border border-navy-900/10 bg-white p-2 shadow-2xl shadow-navy-900/15">
                    {g.items.map((it) => (
                      <Link key={it.href} href={it.href} className="group/item flex items-center justify-between gap-3 rounded-2xl px-4 py-3 transition hover:bg-gold-200/60">
                        <span>
                          <span className="block text-sm font-bold text-navy-900">{it.label}</span>
                          {it.description && <span className="block text-xs text-muted">{it.description}</span>}
                        </span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-saffron-500 opacity-0 transition group-hover/item:opacity-100" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={g.label}
                href={g.href!}
                className={`relative rounded-full px-3.5 py-2 text-[0.92rem] font-semibold transition hover:bg-cream-100 ${
                  isActive(g.href) ? "text-saffron-600" : "text-navy-900"
                }`}
              >
                {g.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={telHref(site.phones[0])}
            className="hidden h-11 w-11 place-items-center rounded-full bg-cream-100 text-navy-900 transition hover:bg-gold-400 lg:grid"
            aria-label={`Call ${site.phones[0]}`}
          >
            <Phone className="h-4 w-4" />
          </a>
          <a
            href={site.links.onlineAdmission}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-11 items-center rounded-full bg-navy-900 px-5 text-sm font-bold text-white transition hover:bg-saffron-500 sm:inline-flex"
          >
            Apply Now
          </a>
          <button
            onClick={() => setOpen(true)}
            className="flex h-11 items-center gap-2 rounded-full bg-navy-900 px-4 text-sm font-bold text-white xl:hidden"
            aria-label="Open menu"
          >
            <span className="flex flex-col gap-1">
              <span className="h-0.5 w-4 rounded bg-white" />
              <span className="h-0.5 w-3 rounded bg-gold-400" />
            </span>
            Menu
          </button>
        </div>
      </div>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-navy-900 text-white xl:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="absolute inset-0 bg-grain" />
            <div className="relative flex h-20 items-center justify-between px-5">
              <div className="flex items-center gap-3">
                <Emblem className="h-11 w-11" uid="mob" />
                <span className="font-display text-xl font-extrabold">Haridwar DPS</span>
              </div>
              <button onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full bg-white/10" aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="relative flex-1 px-5 py-4" aria-label="Mobile">
              {nav.map((g, i) => (
                <motion.div
                  key={g.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                  className="border-b border-white/10"
                >
                  {g.items ? (
                    <>
                      <button
                        onClick={() => setOpenGroup(openGroup === g.label ? null : g.label)}
                        className="flex w-full items-center justify-between py-4 text-left font-display text-3xl font-bold"
                        aria-expanded={openGroup === g.label}
                      >
                        {g.label}
                        <ChevronDown className={`h-6 w-6 transition ${openGroup === g.label ? "rotate-180 text-gold-400" : ""}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {openGroup === g.label && (
                          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                            <div className="grid gap-1 pb-4">
                              {g.items.map((it) => (
                                <Link key={it.href} href={it.href} className="rounded-xl px-3 py-2 text-white/75 hover:bg-white/5 hover:text-gold-400">
                                  {it.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link href={g.href!} className="block py-4 font-display text-3xl font-bold hover:text-gold-400">
                      {g.label}
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>
            <div className="relative space-y-3 p-5">
              <a href={site.links.onlineAdmission} target="_blank" rel="noopener noreferrer" className="block rounded-full bg-gold-400 py-4 text-center font-bold text-navy-900">
                Apply Online
              </a>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <a href={telHref(site.phones[0])} className="flex flex-col items-center gap-1 rounded-2xl bg-white/5 py-3"><Phone className="h-4 w-4 text-gold-400" />Call</a>
                <a href={`mailto:${site.email}`} className="flex flex-col items-center gap-1 rounded-2xl bg-white/5 py-3"><Mail className="h-4 w-4 text-gold-400" />Email</a>
                <a href={site.links.erpLogin} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 rounded-2xl bg-white/5 py-3"><LogIn className="h-4 w-4 text-gold-400" />ERP</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
