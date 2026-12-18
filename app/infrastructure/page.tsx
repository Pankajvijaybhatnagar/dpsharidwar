import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import PhotoGrid from "@/components/photos/PhotoGrid";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { facilities } from "@/lib/content";
import { album, photo } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Infrastructure",
  description: "Science and computer labs, classrooms, multipurpose hall, sports ground, transport and infirmary at Haridwar DPS.",
};

const gradients = [
  "from-ganga-500 to-maroon-700",
  "from-saffron-500 to-lotus-500",
  "from-maroon-600 to-maroon-800",
  "from-lotus-500 to-saffron-500",
  "from-gold-500 to-saffron-600",
  "from-tulsi-500 to-ganga-600",
  "from-saffron-400 to-gold-500",
  "from-lotus-400 to-maroon-600",
];

export default function InfrastructurePage() {
  const campus = album("campus");
  const lab = album("science-lab");
  const rooms = album("classrooms");

  return (
    <>
      <PageHero
        eyebrow="Infrastructure"
        title="A campus built for curiosity"
        text="Modern infrastructure, digital facilities, laboratories, games and sports on a green, pollution-free campus."
        crumbs={[{ label: "About", href: "/about" }, { label: "Infrastructure" }]}
        image={photo(2)}
      />

      {/* Campus */}
      <section className="container-x py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading
            eyebrow="Our Campus"
            title={<>Designed around <span className="italic text-saffron-500">light & greenery</span></>}
            text="The new Haridwar DPS building on the Haridwar–Laksar Road brings together warm brick, open terraces, landscaped gardens and large windows, so every space feels calm, airy and close to nature."
          />
          <div className="grid gap-4">
            {campus.photos.map((p, i) => (
              <Reveal key={p.src} delay={i * 0.1} x={i % 2 ? 30 : -30} y={0}>
                <div className="relative overflow-hidden rounded-lg shadow-xl shadow-maroon-900/10">
                  <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(min-width: 1024px) 55vw, 100vw" className="h-auto w-full" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="bg-sandal-100 py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Facilities" title="Everything a growing mind needs" />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {facilities.map((f, i) => {
              const ph = f.photo ? photo(f.photo) : null;
              return (
                <Reveal key={f.name} delay={(i % 2) * 0.1}>
                  <article className="group grid h-full overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-sandal-200 transition duration-500 hover:shadow-2xl hover:shadow-maroon-900/10 sm:grid-cols-[220px_1fr]">
                    <div className={`relative grid min-h-52 place-items-center overflow-hidden bg-gradient-to-br ${gradients[i % gradients.length]}`}>
                      {ph ? (
                        <Image src={ph.src} alt={f.name} fill sizes="(min-width: 640px) 220px, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
                      ) : (
                        <>
                          <div className="absolute inset-0 bg-grain" />
                          <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-white/15 transition duration-700 group-hover:scale-150" />
                          <Icon name={f.icon} className="relative h-16 w-16 text-white transition duration-500 group-hover:scale-110" />
                        </>
                      )}
                    </div>
                    <div className="p-8">
                      <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-saffron-600">
                        <Icon name={f.icon} className="h-4 w-4" /> Facility {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-bold text-maroon-900">{f.name}</h3>
                      <p className="mt-3 leading-relaxed text-muted">{f.text}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Science lab */}
      <section className="container-x py-20 lg:py-28">
        <SectionHeading eyebrow="Inside the Science Lab" title={<>Where questions become <span className="italic text-saffron-500">experiments</span></>} text={lab.text} />
        <div className="mt-12">
          <PhotoGrid photos={lab.photos} title={lab.title} />
        </div>
      </section>

      {/* Classrooms */}
      <section className="bg-maroon-950 py-20 text-white lg:py-28">
        <div className="container-x">
          <SectionHeading light eyebrow="Classrooms & Learning Spaces" title={<>Bright rooms, <span className="italic text-gold-400">open minds</span></>} text={rooms.text} />
          <div className="mt-12">
            <PhotoGrid photos={rooms.photos} title={rooms.title} />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
