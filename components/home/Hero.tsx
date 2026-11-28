"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowUpRight, Award, BookOpenCheck, GraduationCap, Pause, Play } from "lucide-react";
import Emblem from "../Emblem";
import { Button } from "../ui";
import { site } from "@/lib/site";
import { photo } from "@/lib/photos";

const words = ["leaders", "thinkers", "achievers", "innovators", "citizens"];
const ease = [0.22, 1, 0.36, 1] as const;
const SLIDE_MS = 6000;

const slides = [
  { p: photo(1), title: "Our new campus", tag: "Pherupur, Haridwar", href: "/infrastructure", pos: "object-center" },
  { p: photo(142), title: "Krishna Janmashtami", tag: "Celebrations", href: "/gallery#janmashtami", pos: "object-center" },
  { p: photo(88), title: "Independence Day", tag: "National Days", href: "/gallery#independence-day", pos: "object-center" },
  { p: photo(7), title: "Composite Science Lab", tag: "Campus", href: "/gallery#science-lab", pos: "object-center" },
  { p: photo(57), title: "Annual Result Day", tag: "Celebrations", href: "/gallery#annual-result", pos: "object-top" },
  { p: photo(173), title: "Curious minds at work", tag: "Academics", href: "/gallery#classrooms", pos: "object-center" },
];

const facts = [
  { icon: Award, label: "CBSE Affiliated", sub: `Affiliation No. ${site.cbse.affiliation}` },
  { icon: GraduationCap, label: "Nursery to Class XII", sub: "Science · Commerce · Humanities" },
  { icon: BookOpenCheck, label: "Board-Exam Ready", sub: "Periodic, pre-board & annual exams" },
];

export default function Hero() {
  const [w, setW] = useState(0);
  const [s, setS] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setW((n) => (n + 1) % words.length), 2600);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setS((n) => (n + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [s, paused]);

  const cur = slides[s];

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-950 text-white">
      {/* Slideshow */}
      <div className="absolute inset-0 -z-10">
        <AnimatePresence initial={false}>
          <motion.div
            key={cur.p.src}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.2 }, scale: { duration: SLIDE_MS / 1000 + 1.2, ease: "linear" } }}
          >
            <Image src={cur.p.src} alt={cur.p.alt} fill preload={s === 0} sizes="100vw" className={`object-cover ${cur.pos}`} />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/75 to-navy-950/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/60" />
        <div className="absolute inset-0 bg-grain opacity-60" />
        <div className="absolute -left-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-saffron-500/20 blur-[140px]" />
      </div>

      <div className="container-x relative flex flex-1 flex-col justify-center pb-40 pt-32 lg:pb-44 lg:pt-36">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_340px]">
          {/* Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="flex flex-wrap items-center gap-4"
            >
              <span className="relative grid h-20 w-20 place-items-center sm:h-24 sm:w-24">
                <span className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-gold-400/60" />
                <span className="absolute inset-1.5 rounded-full bg-white shadow-[0_0_40px_rgba(214,172,75,0.45)]" />
                <Emblem className="relative h-[4.1rem] w-[4.1rem] sm:h-20 sm:w-20" />
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-400" />
                </span>
                Admissions open · Nursery to Class XI
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease }}
              className="mt-8 max-w-4xl font-display text-[2.7rem] font-bold leading-[1.02] tracking-tight sm:text-7xl lg:text-[5.4rem]"
            >
              Shaping tomorrow&apos;s
              <br />
              <span className="relative inline-block whitespace-nowrap">
                <span className="invisible font-serif font-normal italic">innovators</span>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={words[w]}
                    initial={{ y: "60%", opacity: 0, filter: "blur(6px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{ y: "-60%", opacity: 0, filter: "blur(6px)" }}
                    transition={{ duration: 0.55, ease }}
                    className="absolute inset-0 font-serif font-normal italic text-gold-400"
                  >
                    {words[w]}
                  </motion.span>
                </AnimatePresence>
                <span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-gold-400 to-saffron-500" />
              </span>
              <br />
              <span className="text-white/90">rooted in timeless values</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-white/75"
            >
              Rigorous CBSE academics, joyful celebrations and a green campus on the Haridwar–Laksar Road, guided by
              our motto <b className="text-white">Service Before Self</b>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease }}
              className="mt-9 flex flex-wrap gap-4"
            >
              <Button href={site.links.onlineAdmission} variant="sun" external>Apply for Admission</Button>
              <Button href="/gallery" variant="light">Explore Campus Life</Button>
            </motion.div>
          </div>

          {/* Slide card + thumbnails */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease }}
            className="hidden lg:block"
          >
            <div className="rounded-[2rem] border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                <span>Now showing</span>
                <span className="tabular-nums text-white/60">
                  {String(s + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
                </span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={cur.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  <Link href={cur.href} className="group mt-3 flex items-start justify-between gap-3">
                    <span>
                      <span className="block font-display text-2xl font-bold leading-tight">{cur.title}</span>
                      <span className="mt-1 block text-sm text-white/60">{cur.tag}</span>
                    </span>
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-gold-400 transition group-hover:rotate-45" />
                  </Link>
                </motion.div>
              </AnimatePresence>

              <div className="mt-5 grid grid-cols-3 gap-2">
                {slides.map((sl, i) => (
                  <button
                    key={sl.p.src}
                    onClick={() => setS(i)}
                    aria-label={`Show ${sl.title}`}
                    className={`group relative aspect-[4/3] overflow-hidden rounded-xl transition ${i === s ? "ring-2 ring-gold-400" : "opacity-60 hover:opacity-100"}`}
                  >
                    <Image src={sl.p.src} alt="" fill sizes="110px" className="object-cover transition duration-500 group-hover:scale-110" />
                    <span className="absolute inset-x-1.5 bottom-1.5 h-1 overflow-hidden rounded-full bg-white/30">
                      {i === s && (
                        <motion.span
                          key={`${s}-${paused}`}
                          className="block h-full origin-left rounded-full bg-gold-400"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: paused ? 0 : 1 }}
                          transition={{ duration: paused ? 0 : SLIDE_MS / 1000, ease: "linear" }}
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>

              <button
                onClick={() => setPaused((v) => !v)}
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-white/70 transition hover:text-white"
              >
                {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                {paused ? "Play slideshow" : "Pause slideshow"}
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile slide dots */}
      <div className="absolute inset-x-0 bottom-32 flex justify-center gap-2 lg:hidden">
        {slides.map((sl, i) => (
          <button
            key={sl.p.src}
            onClick={() => setS(i)}
            aria-label={`Show ${sl.title}`}
            className={`h-1.5 rounded-full transition-all ${i === s ? "w-8 bg-gold-400" : "w-3 bg-white/40"}`}
          />
        ))}
      </div>

      {/* Fact strip */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8, ease }}
        className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-navy-950/60 backdrop-blur-xl"
      >
        <div className="container-x grid grid-cols-1 divide-white/10 sm:grid-cols-3 sm:divide-x">
          {facts.map((f, i) => (
            <div key={f.label} className={`items-center gap-4 py-5 sm:flex sm:px-6 sm:first:pl-0 ${i === 0 ? "flex" : "hidden"}`}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold-400 text-navy-950">
                <f.icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-bold">{f.label}</span>
                <span className="block text-xs text-white/60">{f.sub}</span>
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      <a
        href="#welcome"
        aria-label="Scroll down"
        className="absolute bottom-28 right-6 hidden h-12 w-12 place-items-center rounded-full border border-white/25 text-white/80 transition hover:bg-white hover:text-navy-900 lg:bottom-32 xl:grid"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}
