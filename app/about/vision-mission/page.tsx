import type { Metadata } from "next";
import { Eye, Target } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Corners, Divider } from "@/components/Sacred";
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
        title="Educating minds, enriching lives, empowering generations"
        crumbs={[{ label: "About", href: "/about" }, { label: "Vision & Mission" }]}
       image={photo(46)} />

      <section className="container-x grid gap-8 py-20 lg:grid-cols-2 lg:py-28">
        <Reveal>
          <div className="relative h-full overflow-hidden border-4 border-double border-gold-400 bg-maroon-800 p-9 text-white sm:p-12">
            <div className="absolute inset-0 bg-jali-dark" />
            <Corners className="text-gold-400/60" />
            <div className="relative">
              <Eye className="h-11 w-11 text-gold-400" />
              <h2 className="mt-6 font-cinzel text-sm font-bold uppercase tracking-[0.26em] text-gold-300">Our Vision</h2>
              <p className="mt-4 font-display text-3xl font-bold italic leading-snug text-gold-200 sm:text-4xl">
                “{visionMission.visionTagline}”
              </p>
              <Divider className="mt-6 w-44 text-gold-400" />
              <div className="mt-6 space-y-5">
                {visionMission.vision.map((v) => (
                  <p key={v} className="text-lg leading-relaxed text-white/85">“{v}”</p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative h-full overflow-hidden border-4 border-double border-maroon-700 bg-gold-200/60 p-9 text-maroon-900 sm:p-12">
            <div className="absolute inset-0 bg-jali" />
            <Corners className="text-maroon-700/50" />
            <div className="relative">
              <Target className="h-11 w-11 text-saffron-600" />
              <h2 className="mt-6 font-cinzel text-sm font-bold uppercase tracking-[0.26em] text-saffron-600">Our Mission</h2>
              <p className="mt-4 font-display text-3xl font-bold italic leading-snug text-maroon-800 sm:text-4xl">
                “{visionMission.missionTagline}”
              </p>
              <Divider className="mt-6 w-44 text-gold-500" />
              <p className="mt-6 text-lg leading-relaxed text-maroon-900/85">“{visionMission.mission}”</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-sandal-100 py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading center eyebrow="The Whole Child" title="Nurturing every dimension of growth" text={visionMission.objective} />
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3">
            {dims.map((d, i) => (
              <Reveal key={d} delay={i * 0.06}>
                <div className="rounded-md bg-white p-6 text-center font-display text-xl font-bold text-maroon-900 shadow-sm ring-1 ring-sandal-200 transition hover:bg-maroon-900 hover:text-gold-400">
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
              <span key={q} className="rounded-full border border-saffron-400/50 bg-saffron-100/60 px-5 py-2.5 font-medium text-maroon-900 transition hover:bg-saffron-500 hover:text-white">
                {q}
              </span>
            ))}
          </div>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {visionMission.relationships.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.1}>
              <div className="h-full border-l-4 border-saffron-500 bg-white p-8 shadow-sm">
                <h3 className="font-display text-xl font-bold text-maroon-900">{r.title}</h3>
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
