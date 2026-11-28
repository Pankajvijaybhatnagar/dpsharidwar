import type { Metadata } from "next";
import { Eye, Target } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { photo } from "@/lib/photos";
import { visionMission } from "@/lib/content";

export const metadata: Metadata = { title: "Vision & Mission", description: "The vision, mission and educational philosophy of Haridwar DPS." };

const dims = ["Intellectually", "Physically", "Mentally", "Morally", "Socially", "Spiritually"];

export default function VisionMissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Vision & Mission"
        title="Value-based, holistic, quality education"
        crumbs={[{ label: "About", href: "/about" }, { label: "Vision & Mission" }]}
       image={photo(46)} />

      <section className="container-x grid gap-6 py-20 md:grid-cols-2 lg:py-28">
        {[
          { icon: Eye, label: "Our Vision", text: visionMission.objective, dark: true },
          { icon: Target, label: "Our Mission", text: visionMission.aim, dark: false },
        ].map((c, i) => (
          <Reveal key={c.label} delay={i * 0.1}>
            <div className={`relative h-full overflow-hidden rounded-[2rem] p-10 sm:p-14 ${c.dark ? "bg-navy-900 text-white" : "bg-gradient-to-br from-gold-200 to-saffron-100 text-navy-900"}`}>
              {c.dark && <div className="absolute inset-0 bg-grain" />}
              <c.icon className={`relative h-12 w-12 ${c.dark ? "text-gold-400" : "text-saffron-600"}`} />
              <h2 className="relative mt-8 font-display text-3xl font-bold">{c.label}</h2>
              <p className={`relative mt-4 text-lg leading-relaxed ${c.dark ? "text-white/75" : "text-navy-800"}`}>{c.text}</p>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="bg-cream-100 py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading center eyebrow="The Whole Child" title="Nurturing every dimension of growth" />
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3">
            {dims.map((d, i) => (
              <Reveal key={d} delay={i * 0.06}>
                <div className="rounded-2xl bg-white p-6 text-center font-display text-xl font-bold text-navy-900 shadow-sm ring-1 ring-cream-200 transition hover:bg-navy-900 hover:text-gold-400">
                  {d}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-20 lg:py-28">
        <SectionHeading eyebrow="Qualities We Build" title="Character is the true measure of education" />
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-3">
            {visionMission.qualities.map((q) => (
              <span key={q} className="rounded-full border border-saffron-400/50 bg-saffron-100/60 px-5 py-2.5 font-medium text-navy-900 transition hover:bg-saffron-500 hover:text-white">
                {q}
              </span>
            ))}
          </div>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {visionMission.relationships.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.1}>
              <div className="h-full border-l-4 border-saffron-500 bg-white p-8 shadow-sm">
                <h3 className="font-display text-xl font-bold text-navy-900">{r.title}</h3>
                <p className="mt-2 text-muted">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
