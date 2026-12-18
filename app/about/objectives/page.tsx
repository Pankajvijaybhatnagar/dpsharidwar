import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { CtaBand, PageHero } from "@/components/ui";
import { photo } from "@/lib/photos";
import { objectives } from "@/lib/content";

export const metadata: Metadata = { title: "Objectives", description: "The objectives that guide teaching and learning at Haridwar DPS." };

export default function ObjectivesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Objectives"
        title="Our promises to every child"
        text="These objectives guide every classroom, every activity and every interaction at Haridwar DPS."
        crumbs={[{ label: "About", href: "/about" }, { label: "Objectives" }]}
       image={photo(173)} />
      <section className="container-x py-20 lg:py-28">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {objectives.map((o, i) => (
            <Reveal key={o} delay={(i % 3) * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-lg border border-sandal-200 bg-white p-8 transition duration-500 hover:-translate-y-1 hover:border-transparent hover:shadow-2xl hover:shadow-maroon-900/10">
                <span className="absolute -right-3 -top-6 font-display text-[7rem] font-bold leading-none text-sandal-200 transition group-hover:text-saffron-100">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative block h-1 w-12 rounded-full bg-gradient-to-r from-saffron-500 to-gold-400 transition-all duration-500 group-hover:w-24" />
                <p className="relative mt-6 font-display text-xl font-medium leading-snug text-maroon-900">{o}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
