import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Leaf, Lightbulb, MapPin, Palette } from "lucide-react";
import Reveal from "@/components/Reveal";
import Emblem from "@/components/Emblem";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import Image from "next/image";
import PhotoGrid from "@/components/photos/PhotoGrid";
import { album, photo } from "@/lib/photos";
import { aboutParagraphs, homeIntro } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Haridwar DPS, Pherupur: our trust, our green campus on Laksar Road and our commitment to value-based education.",
};

const highlights = [
  { icon: Palette, title: "Art-Integrated Learning", text: "Teaching aligned with the National Education Policy, with art woven into every subject." },
  { icon: Leaf, title: "Green Campus", text: "A lush, pollution-free environment on the Haridwar–Laksar Road." },
  { icon: Lightbulb, title: "Modern Skills", text: "Digital facilities and labs that prepare students for tomorrow." },
  { icon: MapPin, title: "Rooted in Haridwar", text: "Education guided by the culture and spirit of the holy city." },
];

const explore = [
  { title: "School Motto", href: "/about/motto", text: "Service Before Self" },
  { title: "Vision & Mission", href: "/about/vision-mission", text: "Our educational philosophy" },
  { title: "Objectives", href: "/about/objectives", text: "Eleven promises to every child" },
  { title: "The Logo", href: "/about/logo", text: "Sun, Conch, Lamp & Lotus" },
  { title: "Infrastructure", href: "/infrastructure", text: "Labs, library & sports" },
  { title: "Committees", href: "/about/committees", text: "SMC, POCSO & PTA" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A school shaped by faith, built for the future"
        text="Haridwar DPS, Pherupur combines the timeless values of Indian culture with modern, holistic CBSE education."
        crumbs={[{ label: "About Us" }]}
       image={photo(1)} />

      <section className="container-x grid gap-14 py-20 lg:grid-cols-[1.2fr_1fr] lg:py-28">
        <div>
          <SectionHeading eyebrow="Our Story" title={<>Under the aegis of <span className="italic text-saffron-600">{site.trust}</span></>} />
          <Reveal delay={0.1} className="prose-school mt-8">
            <p>{homeIntro.trust}</p>
            {aboutParagraphs.map((p) => <p key={p}>{p}</p>)}
            <p>{homeIntro.school}</p>
          </Reveal>
        </div>
        <Reveal x={30} y={0}>
          <div className="sticky top-28 overflow-hidden rounded-lg bg-maroon-900 p-8 text-white">
            <div className="absolute inset-0 bg-grain" />
            <div className="relative flex flex-col items-center text-center">
              <Emblem className="h-40 w-40" withText uid="about" />
              <h3 className="mt-6 font-display text-2xl font-bold">School at a Glance</h3>
            </div>
            <dl className="relative mt-8 space-y-4 text-sm">
              {[
                ["School", "Haridwar DPS, Pherupur"],
                ["Formerly", site.formerly],
                ["Board", "CBSE, New Delhi"],
                ["Affiliation No.", site.cbse.affiliation],
                ["School Code", site.cbse.schoolCode],
                ["Address", `${site.address.line1}, ${site.address.line2}, ${site.address.state}`],
                ["Phone", site.phones.join(" / ")],
                ["Email", site.email],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 border-b border-white/10 pb-3">
                  <dt className="shrink-0 text-white/50">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </section>

      <section className="bg-sandal-100 py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading center eyebrow="What Sets Us Apart" title="Learning in harmony with nature and values" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h, i) => (
              <Reveal key={h.title} delay={i * 0.08}>
                <div className="h-full rounded-lg bg-white p-8 text-center shadow-sm ring-1 ring-sandal-200 transition hover:-translate-y-1 hover:shadow-xl">
                  <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-ganga-500 to-ganga-600 text-white">
                    <h.icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 font-display text-lg font-bold text-maroon-900">{h.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{h.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-maroon-950 py-20 text-white lg:py-28">
        <div className="absolute inset-0 bg-grain" />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1fr_1.2fr]">
          <SectionHeading
            light
            eyebrow="Our People"
            title={<>Teachers who <span className="italic text-gold-400">care</span></>}
            text="A dedicated team of teachers and staff who guide every child with patience, discipline and warmth, in the classroom and beyond."
          />
          <Reveal x={30} y={0}>
            <div className="grid grid-cols-2 gap-4">
              {[177, 85, 172, 130].map((n, i) => {
                const p = photo(n);
                return (
                  <div key={n} className={`relative aspect-[4/3] overflow-hidden rounded-md ring-1 ring-white/10 ${i % 2 ? "translate-y-6" : ""}`}>
                    <Image src={p.src} alt="Teachers and staff of Haridwar DPS" fill sizes="(min-width: 1024px) 30vw, 50vw" className="object-cover transition duration-700 hover:scale-105" />
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-20 lg:py-28">
        <SectionHeading eyebrow="Campus" title={<>A glimpse of <span className="italic text-saffron-500">our school</span></>} />
        <div className="mt-12">
          <PhotoGrid photos={[...album("campus").photos, ...album("science-lab").photos.slice(0, 3), ...album("classrooms").photos.slice(0, 5)]} title="Haridwar DPS campus" cols="columns-2 lg:columns-3" />
        </div>
      </section>

      <section className="container-x py-20 lg:py-28">
        <SectionHeading eyebrow="Explore" title="Get to know us better" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {explore.map((e, i) => (
            <Reveal key={e.href} delay={i * 0.06}>
              <Link href={e.href} className="group flex items-center justify-between rounded-lg border border-sandal-200 bg-white p-6 transition hover:border-maroon-900 hover:bg-maroon-900">
                <div>
                  <div className="font-display text-xl font-bold text-maroon-900 group-hover:text-white">{e.title}</div>
                  <div className="text-sm text-muted group-hover:text-white/60">{e.text}</div>
                </div>
                <ArrowUpRight className="h-6 w-6 text-saffron-600 transition group-hover:rotate-45 group-hover:text-gold-400" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
