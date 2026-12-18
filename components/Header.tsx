"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, LogIn, Mail, Menu, Phone, X } from "lucide-react";
import Emblem from "./Emblem";
import { EmblemBand, Om } from "./Sacred";
import { nav, site, telHref } from "@/lib/site";

/**
 * Traditional school masthead: a verse bar, the emblem and name, and a solid
 * red navigation bar that stays at the top of the screen while scrolling.
 */
export default function Header() {
  const pathname = usePathname();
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
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href?: string, items?: { href: string }[]) => {
    if (href) return href === "/" ? pathname === "/" : pathname.startsWith(href);
    return items?.some((i) => pathname.startsWith(i.href.split("#")[0])) ?? false;
  };

  return (
    <>
      {/* Verse bar */}
      <div className="bg-maroon-900 text-sandal-50">
        <div className="container-x flex min-h-9 items-center justify-between gap-4 py-1.5 text-xs">
          <p className="flex min-w-0 items-center gap-2">
            <Om className="text-base text-gold-400" />
            <span className="font-deva text-[0.95rem] text-gold-300">असतो मा सद्गमय । तमसो मा ज्योतिर्गमय ।</span>
            <span className="hidden text-white/60 lg:inline">Lead us from untruth to truth, from darkness to light.</span>
          </p>
          <div className="hidden shrink-0 items-center gap-5 text-white/80 md:flex">
            <a href={telHref(site.phones[0])} className="flex items-center gap-1.5 hover:text-gold-300"><Phone className="h-3.5 w-3.5 text-gold-400" />{site.phones[0]}</a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 hover:text-gold-300"><Mail className="h-3.5 w-3.5 text-gold-400" />{site.email}</a>
            <a href={site.links.erpLogin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-gold-300"><LogIn className="h-3.5 w-3.5 text-gold-400" />ERP Login</a>
          </div>
        </div>
      </div>

      {/* Masthead */}
      <header className="relative bg-sandal-50">
        <div className="container-x flex items-center justify-between gap-4 py-3 sm:py-4">
          <Link href="/" className="flex items-center gap-3 sm:gap-4" aria-label="Haridwar DPS home">
            <Emblem className="h-16 w-16 sm:h-20 sm:w-20" />
            <div>
              <div className="font-display text-2xl font-bold leading-none text-maroon-800 sm:text-[2.1rem]">Haridwar DPS</div>
              <div className="mt-1.5 font-cinzel text-[10px] font-semibold uppercase tracking-[0.22em] text-saffron-600 sm:text-xs">
                Pherupur · Haridwar · Uttarakhand
              </div>
              <div className="mt-1 hidden text-xs text-muted sm:block">
                Affiliated to CBSE, New Delhi · Aff. No. {site.cbse.affiliation} · School Code {site.cbse.schoolCode}
              </div>
            </div>
          </Link>
          <div className="hidden items-center gap-6 lg:flex">
            <div className="text-right">
              <div className="font-deva text-xl text-maroon-700">॥ सेवा परमो धर्मः ॥</div>
              <div className="font-display text-base italic text-muted">{site.motto}</div>
            </div>
            <a
              href={site.links.onlineAdmission}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-maroon-700 bg-maroon-700 px-5 py-2.5 font-cinzel text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-sandal-50 hover:text-maroon-700"
            >
              Admissions Open
            </a>
          </div>
        </div>
        <EmblemBand />
      </header>

      {/* Navigation bar */}
      <div className="sticky top-0 z-50 bg-maroon-700 text-white shadow-md shadow-maroon-950/20">
        <div className="container-x flex h-12 items-center justify-between">
          <nav className="hidden h-full items-stretch xl:flex" aria-label="Main">
            {nav.map((g) =>
              g.items ? (
                <div key={g.label} className="group relative">
                  <button
                    className={`flex h-full items-center gap-1 px-4 text-[0.95rem] font-medium transition hover:bg-maroon-800 ${
                      isActive(undefined, g.items) ? "bg-maroon-800 text-gold-300" : ""
                    }`}
                    aria-haspopup="true"
                  >
                    {g.label}
                    <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                  </button>
                  <div className="invisible absolute left-0 top-full w-72 opacity-0 transition duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <div className="border-t-4 border-gold-400 bg-sandal-50 py-2 shadow-xl shadow-maroon-950/20">
                      {g.items.map((it) => (
                        <Link
                          key={it.href}
                          href={it.href}
                          className="block border-l-4 border-transparent px-5 py-2.5 text-maroon-900 transition hover:border-saffron-500 hover:bg-gold-200/60"
                        >
                          <span className="block text-sm font-semibold">{it.label}</span>
                          {it.description && <span className="block text-xs text-muted">{it.description}</span>}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={g.label}
                  href={g.href!}
                  className={`flex items-center px-4 text-[0.95rem] font-medium transition hover:bg-maroon-800 ${
                    isActive(g.href) ? "bg-maroon-800 text-gold-300" : ""
                  }`}
                >
                  {g.label}
                </Link>
              ),
            )}
          </nav>
          <span className="font-display text-lg font-semibold text-gold-300 xl:hidden">Haridwar DPS</span>
          <div className="flex items-center gap-2">
            <a
              href={site.links.onlineAdmission}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden bg-gold-400 px-4 py-1.5 text-sm font-semibold text-maroon-950 transition hover:bg-white sm:inline-block"
            >
              Apply Online
            </a>
            <button
              onClick={() => setOpen(true)}
              className="flex items-center gap-2 border border-white/30 px-3 py-1.5 text-sm font-semibold xl:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" /> Menu
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-maroon-900 text-white xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <Emblem className="h-12 w-12" />
                <span className="font-display text-2xl font-bold text-gold-300">Haridwar DPS</span>
              </div>
              <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center border border-white/30" aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 px-5 py-2" aria-label="Mobile">
              {nav.map((g) => (
                <div key={g.label} className="border-b border-white/10">
                  {g.items ? (
                    <>
                      <button
                        onClick={() => setOpenGroup(openGroup === g.label ? null : g.label)}
                        className="flex w-full items-center justify-between py-3.5 text-left font-display text-2xl font-semibold"
                        aria-expanded={openGroup === g.label}
                      >
                        {g.label}
                        <ChevronDown className={`h-5 w-5 transition ${openGroup === g.label ? "rotate-180 text-gold-400" : ""}`} />
                      </button>
                      {openGroup === g.label && (
                        <div className="grid gap-1 pb-3">
                          {g.items.map((it) => (
                            <Link key={it.href} href={it.href} className="border-l-2 border-gold-400/50 px-3 py-2 text-white/80 hover:text-gold-300">
                              {it.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link href={g.href!} className="block py-3.5 font-display text-2xl font-semibold hover:text-gold-300">
                      {g.label}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
            <div className="space-y-3 p-5">
              <p className="text-center font-deva text-lg text-gold-300">॥ सेवा परमो धर्मः ॥</p>
              <a href={site.links.onlineAdmission} target="_blank" rel="noopener noreferrer" className="block bg-gold-400 py-3.5 text-center font-bold text-maroon-950">
                Apply Online
              </a>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <a href={telHref(site.phones[0])} className="flex flex-col items-center gap-1 border border-white/15 py-3"><Phone className="h-4 w-4 text-gold-400" />Call</a>
                <a href={`mailto:${site.email}`} className="flex flex-col items-center gap-1 border border-white/15 py-3"><Mail className="h-4 w-4 text-gold-400" />Email</a>
                <a href={site.links.erpLogin} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1 border border-white/15 py-3"><LogIn className="h-4 w-4 text-gold-400" />ERP</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
