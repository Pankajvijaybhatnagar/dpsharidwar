import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Emblem from "@/components/Emblem";
import { EmblemDiamond, Mandala } from "@/components/Sacred";
import { CtaBand, PageHero } from "@/components/ui";
import { logoSymbols } from "@/lib/content";

export const metadata: Metadata = { title: "The Logo", description: "The meaning of the Sun, Conch, Lamp and Lotus in the Haridwar DPS emblem." };

// Panel colours follow the emblem: Sun on white, Conch on red, Lamp on black, Lotus on sky-blue.
const tone = [
  "border-gold-400 bg-white text-maroon-900",
  "border-maroon-600 bg-maroon-600 text-white",
  "border-ink bg-ink text-white",
  "border-ganga-500 bg-ganga-500 text-white",
];

export default function LogoPage() {
  return (
    <>
      <PageHero
        eyebrow="The Emblem"
        title="Four symbols, one purpose"
        text="Our emblem brings together the Sun, the Conch, the Lamp and the Lotus, each one a lesson for life."
        crumbs={[{ label: "About", href: "/about" }, { label: "The Emblem" }]}
      />
      <section className="container-x grid items-center gap-16 py-20 lg:grid-cols-[1fr_1.3fr] lg:py-28">
        <Reveal className="relative mx-auto grid place-items-center">
          <Mandala className="absolute h-[22rem] w-[22rem] text-gold-500/40 sm:h-[28rem] sm:w-[28rem]" />
          <span className="relative grid h-64 w-64 place-items-center rounded-full bg-white ring-8 ring-gold-400 sm:h-80 sm:w-80">
            <Emblem className="h-56 w-56 sm:h-72 sm:w-72" />
          </span>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          {logoSymbols.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.1}>
              <div className={`h-full border-2 p-7 ${tone[i]}`}>
                <div className="flex items-center gap-3">
                  <span className="h-3 w-3 rotate-45 bg-gold-400" />
                  <h2 className="font-display text-3xl font-bold">{s.name}</h2>
                </div>
                <p className="mt-3 leading-relaxed opacity-90">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="container-x pb-10 text-center">
        <EmblemDiamond className="mx-auto h-40 w-40" />
        <p className="mx-auto mt-4 max-w-xl font-display text-xl italic text-muted">
          Light from the Sun, awakening from the Conch, service from the Lamp and purity from the Lotus.
        </p>
      </section>
      <CtaBand />
    </>
  );
}
