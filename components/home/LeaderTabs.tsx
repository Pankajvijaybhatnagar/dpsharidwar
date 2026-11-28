"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Quote } from "lucide-react";
import Emblem from "../Emblem";
import type { Leader } from "@/lib/content";

const tone: Record<Leader["slug"], string> = {
  founder: "bg-saffron-500",
  president: "bg-ganga-500",
  principal: "bg-plum-500",
};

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
              className={`group relative flex shrink-0 items-center gap-4 rounded-3xl border-2 p-4 text-left transition ${
                on ? "border-navy-900 bg-white shadow-lg shadow-navy-900/10" : "border-transparent bg-cream-100 hover:bg-white"
              }`}
            >
              <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${tone[x.slug]}`}>
                <Emblem className="h-11 w-11" uid={`lt-${x.slug}`} />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-[0.16em] text-muted">Message from the</span>
                <span className="block font-display text-xl font-extrabold text-navy-900">{x.role}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="relative min-h-[26rem] overflow-hidden rounded-[2.5rem] bg-navy-900 p-8 text-white sm:p-12">
        <div className="absolute inset-0 bg-grain" />
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-mandala animate-spin-slow" />
        <AnimatePresence mode="wait">
          <motion.div
            key={l.slug}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <Quote className={`h-12 w-12 rounded-2xl p-2.5 text-white ${tone[l.slug]}`} />
            <p className="mt-8 font-serif text-3xl italic leading-[1.2] text-balance sm:text-[2.6rem]">“{l.excerpt}”</p>
            {l.quote && (
              <p className="mt-6 text-white/70">
                <span className="font-deva text-2xl text-gold-400">{l.quote.deva}</span>{" "}
                <span className="text-sm">({l.quote.roman}: “{l.quote.meaning}”)</span>
              </p>
            )}
            <p className="mt-6 max-w-2xl leading-relaxed text-white/60">{l.paragraphs[1]}</p>
            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-6">
              <div>
                <div className="font-display text-lg font-bold">{l.name}</div>
                <div className="font-hand text-xl text-gold-400">{l.role}, Haridwar DPS</div>
              </div>
              <Link
                href={`/leadership/${l.slug}`}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-navy-900 transition hover:bg-gold-400"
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
