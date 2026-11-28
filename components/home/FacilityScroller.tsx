"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { photo } from "@/lib/photos";
import { ArrowUpRight } from "lucide-react";
import Icon from "../Icon";
import { Eyebrow } from "../ui";
import { facilities } from "@/lib/content";

const palette = [
  "bg-saffron-500 text-white",
  "bg-gold-400 text-navy-900",
  "bg-ganga-500 text-white",
  "bg-plum-400 text-navy-900",
  "bg-white text-navy-900",
  "bg-saffron-100 text-navy-900",
  "bg-ganga-100 text-navy-900",
  "bg-gold-200 text-navy-900",
];

/** Vertical scrolling drives a horizontal track of facility cards. */
export default function FacilityScroller() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);
  const [vh, setVh] = useState(800);

  useEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setShift(Math.max(0, track.current.scrollWidth - window.innerWidth));
      setVh(window.innerHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -shift]);

  return (
    <section ref={section} className="relative bg-navy-900 text-white" style={{ height: shift + vh }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 bg-grain" />
        <div className="absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-plum-500/30 blur-[120px]" />
        <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-saffron-500/25 blur-[120px]" />

        <div className="container-x relative flex items-end justify-between gap-6">
          <div>
            <Eyebrow light>Campus & Infrastructure</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1] tracking-tight sm:text-6xl">
              Spaces built for <span className="italic text-gold-400">discovery</span>
            </h2>
          </div>
          <Link href="/infrastructure" className="hidden shrink-0 items-center gap-2 rounded-full border-2 border-white/30 px-5 py-2.5 text-sm font-bold transition hover:bg-white hover:text-navy-900 md:inline-flex">
            All facilities <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <motion.div ref={track} style={{ x }} className="relative mt-10 flex w-max gap-6 pl-4 pr-8 sm:pl-[max(1.5rem,calc((100vw-80rem)/2+2rem))]">
          {facilities.map((f, i) => {
            const ph = f.photo ? photo(f.photo) : null;
            return (
              <article
                key={f.name}
                className={`group relative flex h-[22rem] w-[17rem] shrink-0 flex-col justify-between overflow-hidden rounded-[2rem] p-7 transition-transform duration-500 hover:-translate-y-1 sm:h-[26rem] sm:w-[21rem] ${
                  ph ? "bg-navy-950 text-white" : palette[i % palette.length]
                } ${i % 2 ? "sm:translate-y-8" : ""}`}
              >
                {ph && (
                  <>
                    <Image src={ph.src} alt={f.name} fill sizes="340px" className="object-cover transition duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/50 to-navy-950/10" />
                  </>
                )}
                <div className="relative flex items-start justify-between">
                  <span className={`font-display text-6xl font-extrabold ${ph ? "text-white/60" : "opacity-25"}`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={`grid h-14 w-14 place-items-center rounded-2xl transition duration-500 group-hover:rotate-12 group-hover:scale-110 ${ph ? "bg-white/20 backdrop-blur" : "bg-navy-900/10"}`}>
                    <Icon name={f.icon} className="h-7 w-7" />
                  </span>
                </div>
                <div className="relative">
                  <h3 className="font-display text-2xl font-extrabold leading-tight">{f.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed opacity-80">{f.text}</p>
                </div>
                {!ph && <div className="absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-white/15 transition duration-700 group-hover:scale-150" />}
              </article>
            );
          })}
        </motion.div>

        <div className="container-x relative mt-14 flex items-center gap-4 text-sm text-white/50">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">Scroll to explore</span>
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
            <motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left rounded-full bg-gradient-to-r from-gold-400 to-saffron-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
