"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Emblem from "../Emblem";
import { Corners, Divider, Om } from "../Sacred";
import type { Leader } from "@/lib/content";

export default function LeaderTabs({ leaders }: { leaders: Leader[] }) {
  const [active, setActive] = useState<Leader["slug"]>("founder");
  const l = leaders.find((x) => x.slug === active)!;

  return (
    <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
      <div className="flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible" role="tablist">
        {leaders.map((x) => {
          const on = x.slug === active;
          return (
            <button
              key={x.slug}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(x.slug)}
              className={`flex shrink-0 items-center gap-4 border-l-4 p-4 text-left transition ${
                on ? "border-saffron-500 bg-white shadow-md shadow-maroon-900/10" : "border-transparent bg-sandal-100 hover:bg-white"
              }`}
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white ring-2 ring-gold-400">
                <Emblem className="h-11 w-11" />
              </span>
              <span>
                <span className="block font-cinzel text-[10px] font-bold uppercase tracking-[0.18em] text-muted">Message from the</span>
                <span className="block font-display text-2xl font-bold text-maroon-800">{x.role}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative min-h-[26rem] overflow-hidden border-4 border-double border-gold-400 bg-maroon-800 p-8 text-white sm:p-12">
        <div className="absolute inset-0 bg-jali-dark" />
        <Corners className="text-gold-400/60" />
        <Om className="pointer-events-none absolute -right-4 -top-10 text-[12rem] text-gold-400/10" />
        <AnimatePresence mode="wait">
          <motion.div
            key={l.slug}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative"
          >
            <p className="font-display text-3xl italic leading-[1.25] text-gold-200 text-balance sm:text-[2.4rem]">“{l.excerpt}”</p>
            <Divider className="mt-6 w-44 text-gold-400" />
            {l.quote && (
              <p className="mt-6 text-white/75">
                <span className="font-deva text-2xl text-gold-300">{l.quote.deva}</span>{" "}
                <span className="text-sm">({l.quote.roman}: “{l.quote.meaning}”)</span>
              </p>
            )}
            <p className="mt-6 max-w-2xl leading-relaxed text-white/70">{l.paragraphs[1]}</p>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-gold-400/30 pt-6">
              <div>
                <div className="font-display text-xl font-bold text-gold-200">{l.name}</div>
                <div className="font-cinzel text-xs tracking-[0.18em] text-white/60">{l.role}, Haridwar DPS</div>
              </div>
              <Link
                href={`/leadership/${l.slug}`}
                className="group inline-flex items-center gap-2 rounded-sm border-2 border-gold-400 bg-gold-400 px-5 py-2.5 text-sm font-semibold text-maroon-950 transition hover:bg-transparent hover:text-gold-300"
              >
                Read full message <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
