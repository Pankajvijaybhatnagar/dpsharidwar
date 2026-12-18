"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Award, BookOpenCheck, GraduationCap } from "lucide-react";
import Emblem from "../Emblem";
import { Button } from "../ui";
import { Corners, Diya, Divider, EmblemBand, Mandala } from "../Sacred";
import { site } from "@/lib/site";
import { photo } from "@/lib/photos";

const SLIDE_MS = 6500;

const slides = [
  { p: photo(1), pos: "object-center" },
  { p: photo(142), pos: "object-center" },
  { p: photo(88), pos: "object-center" },
  { p: photo(2), pos: "object-center" },
  { p: photo(57), pos: "object-top" },
];

const facts = [
  { icon: Award, label: "CBSE Affiliated", sub: `Affiliation No. ${site.cbse.affiliation}` },
  { icon: GraduationCap, label: "Nursery to Class XII", sub: "Science · Commerce · Humanities" },
  { icon: BookOpenCheck, label: "Board-Exam Ready", sub: "Periodic, pre-board & annual exams" },
];

export default function Hero() {
  const [s, setS] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setS((n) => (n + 1) % slides.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [s]);

  const cur = slides[s];

  return (
    <section className="relative isolate overflow-hidden bg-maroon-900 text-white">
      {/* Photo crossfade */}
      <div className="absolute inset-0 -z-10">
        <AnimatePresence initial={false}>
          <motion.div
            key={cur.p.src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4 }}
          >
            <Image src={cur.p.src} alt={cur.p.alt} fill preload={s === 0} sizes="100vw" className={`object-cover ${cur.pos}`} />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-maroon-950/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-maroon-950/40 via-transparent to-maroon-950/80" />
      </div>

      <div className="container-x relative py-16 text-center sm:py-20 lg:py-24">
        <div className="relative mx-auto max-w-4xl border-4 border-double border-gold-400/70 px-5 py-12 sm:px-12 sm:py-14">
          <Corners className="text-gold-400" size="h-10 w-10 sm:h-14 sm:w-14" />

          {/* Emblem on a mandala */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="relative mx-auto grid h-40 w-40 place-items-center sm:h-48 sm:w-48"
          >
            <Mandala className="absolute inset-0 h-full w-full text-gold-400/70" strokeWidth={0.9} />
            <span className="relative grid h-28 w-28 place-items-center rounded-full bg-white ring-4 ring-gold-400 sm:h-32 sm:w-32">
              <Emblem className="h-24 w-24 sm:h-28 sm:w-28" />
            </span>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <p className="mt-6 font-deva text-2xl text-gold-300 sm:text-3xl">॥ सेवा परमो धर्मः ॥</p>
            <h1 className="mt-3 font-display text-5xl font-bold leading-none text-sandal-50 sm:text-7xl lg:text-[5.2rem]">
              Haridwar DPS
            </h1>
            <p className="mt-3 font-cinzel text-xs font-semibold uppercase tracking-[0.32em] text-gold-300 sm:text-sm">
              Pherupur · Haridwar · Uttarakhand
            </p>
            <Divider className="mx-auto mt-6 w-60 text-gold-400" />
            <p className="mx-auto mt-6 max-w-2xl font-display text-xl italic leading-relaxed text-white/90 sm:text-2xl">
              Knowledge, discipline and Indian values, nurtured on the sacred soil of Haridwar under the blessings of Maa Ganga.
            </p>
            <p className="mx-auto mt-3 max-w-xl text-white/70">
              A CBSE school on the Haridwar–Laksar Road, guided by our motto, <b className="font-semibold text-gold-300">{site.motto}</b>.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Button href={site.links.onlineAdmission} variant="sun" external>Apply for Admission</Button>
              <Button href="/about" variant="light">About the School</Button>
            </div>
          </motion.div>

          <div className="mt-10 flex items-end justify-center gap-10">
            <Diya className="h-11 w-9" />
            <div className="flex gap-2 pb-2">
              {slides.map((sl, i) => (
                <button
                  key={sl.p.src}
                  onClick={() => setS(i)}
                  aria-label={`Show photo ${i + 1}`}
                  className={`h-2.5 w-2.5 rotate-45 border border-gold-400 transition ${i === s ? "bg-gold-400" : "bg-transparent"}`}
                />
              ))}
            </div>
            <Diya className="h-11 w-9" />
          </div>
        </div>
      </div>

      {/* Facts */}
      <div className="relative bg-gold-400 text-maroon-950">
        <EmblemBand />
        <div className="container-x grid divide-maroon-900/15 sm:grid-cols-3 sm:divide-x">
          {facts.map((f) => (
            <div key={f.label} className="flex items-center justify-center gap-3 py-4 sm:py-5">
              <f.icon className="h-6 w-6 text-maroon-700" />
              <span className="text-left">
                <span className="block font-display text-lg font-bold leading-tight">{f.label}</span>
                <span className="block text-xs text-maroon-900/75">{f.sub}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
