import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import Emblem from "@/components/Emblem";
import { CtaBand, PageHero } from "@/components/ui";
import { logoSymbols } from "@/lib/content";

export const metadata: Metadata = { title: "The Logo", description: "The meaning of the Sun, Conch, Lamp and Lotus in the Haridwar DPS emblem." };

export default function LogoPage() {
  return (
    <>
      <PageHero
        eyebrow="The Logo"
        title="Four symbols, one purpose"
        text="Our emblem brings together the Sun, the Conch, the Lamp and the Lotus, each one a lesson for life."
        crumbs={[{ label: "About", href: "/about" }, { label: "The Logo" }]}
      />
      <section className="container-x grid items-center gap-16 py-20 lg:grid-cols-[1fr_1.3fr] lg:py-28">
        <Reveal className="relative mx-auto">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-saffron-400/30 to-ganga-500/30 blur-3xl" />
          <Emblem className="relative h-72 w-72 animate-float sm:h-96 sm:w-96" withText uid="logo" />
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          {logoSymbols.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.1}>
              <div className="h-full rounded-3xl bg-white p-7 shadow-sm ring-1 ring-cream-200 transition hover:-translate-y-1 hover:shadow-xl">
                <span className={`inline-block rounded-full bg-gradient-to-r ${s.color} px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white`}>
                  {s.name}
                </span>
                <p className="mt-4 leading-relaxed text-muted">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
