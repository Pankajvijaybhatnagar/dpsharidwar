import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Bell, CalendarDays, Download, LogIn, MapPin, Navigation, UserPlus } from "lucide-react";
import Hero from "@/components/home/Hero";
import LeaderTabs from "@/components/home/LeaderTabs";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import { Corners, Diya, Divider, EmblemBand, EmblemDiamond, Lotus, Mandala, Om, Shloka } from "@/components/Sacred";
import { Button, CtaBand, Eyebrow, SectionHeading } from "@/components/ui";
import { distances, facilities, homeIntro, leaders, logoSymbols, news, streams } from "@/lib/content";
import { album, allPhotos, photo } from "@/lib/photos";
import { notices, site } from "@/lib/site";

const quickLinks = [
  { title: "Online Admission", text: "Register in minutes", href: site.links.onlineAdmission, icon: UserPlus, external: true, cls: "bg-maroon-700 text-white" },
  { title: "Yearly Planner", text: "Events at a glance", href: "/academics#planner", icon: CalendarDays, cls: "bg-gold-400 text-maroon-950" },
  { title: "Downloads", text: "Circulars & disclosures", href: "/downloads", icon: Download, cls: "bg-ganga-600 text-white" },
  { title: "ERP Login", text: "Parent & staff portal", href: site.links.erpLogin, icon: LogIn, external: true, cls: "bg-ink text-white" },
];

// Core values in English and Sanskrit.
const values = [
  { en: "Knowledge", sa: "विद्या" },
  { en: "Values", sa: "संस्कार" },
  { en: "Discipline", sa: "अनुशासन" },
  { en: "Compassion", sa: "करुणा" },
  { en: "Service", sa: "सेवा" },
  { en: "Patriotism", sa: "देशभक्ति" },
];

// Panel colours follow the emblem: Sun on white, Conch on red, Lamp on black, Lotus on sky-blue.
const symbolTone = [
  "border-gold-400 bg-white text-maroon-900",
  "border-maroon-600 bg-maroon-600 text-white",
  "border-ink bg-ink text-white",
  "border-ganga-500 bg-ganga-500 text-white",
];

const features = [
  { title: "Value-based education", text: "Indian culture, moral values and discipline woven into every day, from morning prayer to the last bell.", img: 130 },
  { title: "Art-integrated learning", text: "In line with the NEP, art is a medium to teach concepts across subjects.", img: 67 },
  { title: "Green, peaceful campus", text: "A pollution-free campus on the Haridwar–Laksar Road, close to nature and to Maa Ganga.", img: 2 },
  { title: "Festivals & culture", text: "Janmashtami, Raksha Bandhan, national days and more, celebrated by the whole school family.", img: 142 },
  { title: "Sports, yoga & fitness", text: "Games, drill and yoga that build strength of body and steadiness of mind.", img: 99 },
  { title: "Safe & cared for", text: "RFID identity cards, a secured campus and an attentive staff for every child.", img: 177 },
];

export default function Home() {
  const featuredAlbums = ["janmashtami", "independence-day", "teachers-day", "rakhi", "annual-result", "science-lab"].map(album);
  const photoFacilities = facilities.filter((f) => f.photo).slice(0, 6);

  return (
    <>
      <Hero />

      {/* Values */}
      <section className="bg-maroon-800 text-white">
        <div className="container-x grid grid-cols-3 divide-x divide-white/10 md:grid-cols-6">
          {values.map((v) => (
            <div key={v.en} className="py-5 text-center">
              <div className="font-deva text-2xl text-gold-300">{v.sa}</div>
              <div className="mt-1 font-cinzel text-[10px] font-semibold uppercase tracking-[0.24em] text-white/70">{v.en}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Welcome + notice board */}
      <section className="relative bg-jali">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-[1.35fr_1fr] lg:py-24">
          <div>
            <SectionHeading eyebrow="Welcome" title={<>A school rooted in the <span className="italic text-saffron-600">spirit of Haridwar</span></>} />
            <Reveal delay={0.1} className="prose-school mt-6">
              <p>
                Founded under the blessings of Maa Ganga by Shri Rajesh Swarup Ji Maharaj, Haridwar DPS prepares young
                people for the CBSE Board Examinations and for life. The secondary years are where ambition meets
                character, and every student learns to lead with knowledge, discipline and values.
              </p>
              <p>{homeIntro.trust}</p>
            </Reveal>
            <Reveal className="mt-8 flex flex-wrap gap-4">
              <Button href="/about">Read Our Story</Button>
              <Button href="/about/vision-mission" variant="outline">Vision &amp; Mission</Button>
            </Reveal>
          </div>

          <Reveal x={20} y={0}>
            <div className="border-4 border-double border-maroon-700 bg-sandal-50 shadow-lg shadow-maroon-900/10">
              <div className="flex items-center justify-between bg-maroon-700 px-5 py-3 text-white">
                <span className="flex items-center gap-2 font-cinzel text-sm font-bold uppercase tracking-[0.18em]">
                  <Bell className="h-4 w-4 text-gold-300" /> Notice Board
                </span>
                <Link href="/news" className="text-xs text-gold-300 hover:text-white">View all</Link>
              </div>
              <ul className="divide-y divide-dashed divide-sandal-200 px-5">
                {notices.map((n) => (
                  <li key={n} className="flex gap-3 py-3.5 text-[0.95rem] leading-snug text-ink">
                    <Lotus className="mt-1 h-3 w-5 shrink-0 text-saffron-500" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Shanti mantra */}
      <section className="relative overflow-hidden bg-maroon-900 py-20 text-white lg:py-24">
        <div className="absolute inset-0 bg-jali-dark" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 text-gold-400/10">
          <Mandala className="h-full w-full" />
        </div>
        <div className="container-x relative">
          <Reveal>
            <div className="flex items-end justify-center gap-6">
              <Diya className="h-14 w-12" />
              <Om className="text-6xl text-gold-400 sm:text-7xl" />
              <Diya className="h-14 w-12" />
            </div>
            <Shloka
              light
              className="mt-6"
              lines={["ॐ सह नाववतु । सह नौ भुनक्तु ।", "सह वीर्यं करवावहै ।", "तेजस्वि नावधीतमस्तु मा विद्विषावहै ॥"]}
              meaning="May we, teacher and student, be protected together and nourished together. May we work together with vigour. May our study be full of light, and may there be no ill will between us."
              source="Taittiriya Upanishad · The prayer of the Guru and the Shishya"
            />
          </Reveal>
        </div>
      </section>

      {/* The emblem */}
      <section className="container-x py-20 lg:py-28">
        <SectionHeading center eyebrow="Our Emblem" title={<>Four symbols, <span className="italic text-saffron-600">one way of life</span></>} text="The Sun, the Conch, the Lamp and the Lotus of our emblem are lessons every child carries with them." />
        <div className="mt-14 grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
          <div className="grid gap-6">
            {[0, 1].map((i) => (
              <Reveal key={i} delay={i * 0.1} x={-20} y={0}>
                <SymbolCard i={i} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mx-auto">
            <EmblemDiamond className="h-56 w-56 sm:h-72 sm:w-72" />
          </Reveal>
          <div className="grid gap-6">
            {[2, 3].map((i) => (
              <Reveal key={i} delay={i * 0.1} x={20} y={0}>
                <SymbolCard i={i} />
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-10 text-center">
          <Link href="/about/logo" className="inline-flex items-center gap-2 font-semibold text-maroon-700 hover:text-saffron-600">
            The meaning of our emblem <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <EmblemBand />

      {/* Why us */}
      <section className="bg-sandal-100 py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading center eyebrow="Why Haridwar DPS" title={<>Education with a <span className="italic text-saffron-600">soul</span></>} />
          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => {
              const p = photo(f.img);
              return (
                <Reveal key={f.title} delay={(i % 3) * 0.08}>
                  <article className="h-full border border-sandal-200 bg-sandal-50 p-3 shadow-sm">
                    <div className="arch-tall relative aspect-[4/3] overflow-hidden border-2 border-gold-400">
                      <Image src={p.src} alt={f.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </div>
                    <div className="px-3 pb-3 pt-5 text-center">
                      <h3 className="font-display text-2xl font-bold text-maroon-800">{f.title}</h3>
                      <Divider className="mx-auto mt-2 w-24 text-gold-500" />
                      <p className="mt-3 text-[0.97rem] leading-relaxed text-muted">{f.text}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Streams */}
      <section className="container-x py-20 lg:py-28">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Senior Secondary · Classes XI–XII"
            title={<>Choose <span className="italic text-saffron-600">your path</span></>}
            text="Three streams, one standard of excellence. Students choose the path that fits their strengths and ambitions."
          />
          <Reveal><Button href="/academics/secondary#streams" variant="outline">Compare streams</Button></Reveal>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {streams.map((st, i) => (
            <Reveal key={st.name} delay={i * 0.1}>
              <Link
                href="/academics/secondary#streams"
                className={`group relative flex h-full flex-col border-t-8 bg-white p-8 shadow-sm ring-1 ring-sandal-200 transition hover:shadow-xl hover:shadow-maroon-900/10 ${
                  ["border-maroon-600", "border-gold-400", "border-ganga-500"][i]
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-sandal-100 text-maroon-700 ring-1 ring-gold-400">
                    <Icon name={st.icon} className="h-7 w-7" />
                  </span>
                  <span className="font-cinzel text-xs font-bold tracking-[0.2em] text-muted">{st.tag}</span>
                </div>
                <h3 className="mt-6 font-display text-4xl font-bold text-maroon-800">{st.name}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{st.text}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {st.subjects.slice(0, 3).map((sub) => (
                    <span key={sub} className="border border-sandal-200 bg-sandal-50 px-3 py-1 text-xs font-medium text-maroon-900">{sub}</span>
                  ))}
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-saffron-600">
                  Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Campus */}
      <section className="relative overflow-hidden bg-maroon-900 py-20 text-white lg:py-28">
        <div className="absolute inset-0 bg-jali-dark" />
        <div className="container-x relative">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading light eyebrow="Campus & Infrastructure" title={<>Spaces built for <span className="italic text-gold-300">learning</span></>} />
            <Reveal><Button href="/infrastructure" variant="light">All facilities</Button></Reveal>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {photoFacilities.map((f, i) => {
              const p = photo(f.photo!);
              return (
                <Reveal key={f.name} delay={(i % 3) * 0.08}>
                  <article className="h-full border border-gold-400/30 bg-maroon-950/40">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image src={p.src} alt={f.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                    </div>
                    <div className="p-6">
                      <h3 className="flex items-center gap-2 font-display text-2xl font-bold text-gold-200">
                        <Icon name={f.icon} className="h-5 w-5 text-gold-400" /> {f.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/70">{f.text}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="container-x py-20 lg:py-28">
        <SectionHeading
          eyebrow="Words of Wisdom"
          title={<>Guided by <span className="italic text-saffron-600">our elders</span></>}
          text="Messages from the Founder, President and Principal of Haridwar DPS."
        />
        <div className="mt-12"><LeaderTabs leaders={leaders} /></div>
      </section>

      {/* Gallery */}
      <section className="bg-sandal-100 py-20 lg:py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Life at Haridwar DPS"
              title={<>Festivals, prayers &amp; <span className="italic text-saffron-600">celebrations</span></>}
              text="Assemblies, competitions, national days and festivals, where students lead, perform and grow together."
            />
            <Reveal><Button href="/gallery" variant="outline">See all {allPhotos.length} photos</Button></Reveal>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {featuredAlbums.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 3) * 0.08}>
                <Link href={`/gallery#${a.slug}`} className="group block border border-sandal-200 bg-white p-2 shadow-sm transition hover:shadow-lg">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={a.photos[0].src} alt={a.title} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex items-center justify-between gap-2 px-2 pb-1 pt-3">
                    <span className="font-display text-lg font-bold leading-tight text-maroon-800 sm:text-xl">{a.title}</span>
                    <span className="shrink-0 text-xs text-muted">{a.photos.length} photos</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quick links + News */}
      <section className="container-x grid gap-14 py-20 lg:grid-cols-[1fr_1.2fr] lg:py-28">
        <div>
          <SectionHeading eyebrow="Quick Access" title="For parents & students" />
          <div className="mt-10 grid grid-cols-2 gap-4">
            {quickLinks.map((q, i) => (
              <Reveal key={q.title} delay={i * 0.06}>
                <a
                  href={q.href}
                  {...(q.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`group relative flex aspect-[5/4] flex-col justify-between p-6 transition hover:brightness-110 ${q.cls}`}
                >
                  <Corners className="opacity-40" size="h-6 w-6" />
                  <q.icon className="h-8 w-8" />
                  <div>
                    <div className="font-display text-2xl font-bold leading-tight">{q.title}</div>
                    <div className="mt-1 text-sm opacity-80">{q.text}</div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-end justify-between gap-4">
            <SectionHeading eyebrow="Latest" title="News & Events" />
            <Link href="/news" className="hidden shrink-0 font-semibold text-saffron-600 hover:text-maroon-800 sm:block">View all →</Link>
          </div>
          <div className="mt-8 divide-y divide-sandal-200 border-y border-sandal-200">
            {news.slice(0, 4).map((n, i) => (
              <Reveal key={n.title} delay={i * 0.06} y={12}>
                <Link href={n.href} className="group flex items-center gap-5 py-5">
                  <span className="relative h-20 w-28 shrink-0 overflow-hidden border-2 border-gold-400 sm:h-24 sm:w-32">
                    <Image src={photo(n.image).src} alt="" fill sizes="128px" className="object-cover" />
                  </span>
                  <div className="flex-1">
                    <span className="font-cinzel text-[10px] font-bold uppercase tracking-[0.2em] text-saffron-600">{n.category}</span>
                    <h3 className="mt-1 font-display text-xl font-bold text-maroon-800 group-hover:text-saffron-600">{n.title}</h3>
                    <p className="mt-1 line-clamp-1 text-sm text-muted">{n.text}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-maroon-700 transition group-hover:translate-x-1" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="container-x pb-8">
        <div className="grid border-4 border-double border-gold-500 bg-white lg:grid-cols-2">
          <div className="p-8 sm:p-12">
            <Eyebrow>Find Us</Eyebrow>
            <h2 className="mt-3 font-display text-4xl font-bold leading-[1.05] text-maroon-800 sm:text-5xl">
              Easy to reach from <span className="italic text-saffron-600">across Haridwar</span>
            </h2>
            <p className="mt-4 text-muted">{site.address.line1}, {site.address.line2}, {site.address.state}</p>
            <ol className="relative mt-8 space-y-4 border-l-2 border-dashed border-saffron-400 pl-6">
              {distances.map((d) => (
                <li key={d.place} className="relative flex items-baseline justify-between gap-4">
                  <span className="absolute -left-[30px] top-1.5 h-3 w-3 rotate-45 bg-saffron-500" />
                  <span className="font-medium text-maroon-900">{d.place}</span>
                  <span className="font-display text-xl font-bold text-saffron-600">{d.km} km</span>
                </li>
              ))}
            </ol>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-sm border-2 border-maroon-700 bg-maroon-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-maroon-800"
            >
              <Navigation className="h-4 w-4" /> Get directions
            </a>
          </div>
          <div className="relative min-h-[380px] border-t border-sandal-200 lg:border-l lg:border-t-0">
            <iframe
              title="Haridwar DPS location map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 bg-maroon-700 px-4 py-2 text-sm font-semibold text-white shadow-lg">
              <MapPin className="h-4 w-4" /> Haridwar DPS, Pherupur
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}

function SymbolCard({ i }: { i: number }) {
  const s = logoSymbols[i];
  return (
    <div className={`relative border-2 p-6 ${symbolTone[i]}`}>
      <div className="flex items-center gap-3">
        <span className="h-3 w-3 rotate-45 bg-gold-400" />
        <h3 className="font-display text-2xl font-bold">{s.name}</h3>
      </div>
      <p className="mt-2 text-[0.95rem] leading-relaxed opacity-85">{s.text}</p>
    </div>
  );
}
