import type { Metadata } from "next";
import { HandHeart } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CtaBand, PageHero } from "@/components/ui";
import { photo } from "@/lib/photos";
import { motto } from "@/lib/content";

export const metadata: Metadata = { title: "School Motto", description: "Service Before Self: the motto of Haridwar DPS." };

const facets = [
  { word: "Willingly", text: "Serving from the heart, not from obligation." },
  { word: "Graciously", text: "Serving with humility, kindness and respect." },
  { word: "Selflessly", text: "Serving without expecting anything in return." },
];

export default function MottoPage() {
  return (
    <>
      <PageHero eyebrow="School Motto" title="Service Before Self" crumbs={[{ label: "About", href: "/about" }, { label: "School Motto" }]} image={photo(130)} />

      <section className="container-x py-20 lg:py-28">
        <Reveal>
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-saffron-500 via-saffron-600 to-rose-600 px-8 py-16 text-center text-white sm:px-16">
            <div className="absolute inset-0 bg-grain" />
            <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10" />
            <HandHeart className="relative mx-auto h-14 w-14 text-white/90" />
            <p className="relative mt-8 font-display text-4xl font-bold italic leading-tight sm:text-6xl">
              “Service Before Self”
            </p>
            <p className="relative mx-auto mt-6 max-w-xl text-lg text-white/85">The joy lies in giving, not in receiving.</p>
          </div>
        </Reveal>

        <div className="mx-auto mt-20 grid max-w-5xl gap-6 md:grid-cols-3">
          {facets.map((f, i) => (
            <Reveal key={f.word} delay={i * 0.1}>
              <div className="h-full rounded-3xl border border-cream-200 bg-white p-8 text-center">
                <div className="font-display text-5xl font-bold text-gold-400">{i + 1}</div>
                <h3 className="mt-3 font-display text-2xl font-bold text-navy-900">{f.word}</h3>
                <p className="mt-2 text-muted">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="prose-school mx-auto mt-16 max-w-3xl text-center">
          {motto.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
      </section>
      <CtaBand />
    </>
  );
}
