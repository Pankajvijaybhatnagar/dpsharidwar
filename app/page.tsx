import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight, Award, CalendarDays, GraduationCap, Download, Leaf, LogIn, MapPin, Navigation, Palette, ShieldCheck, Trophy, UserPlus,
} from "lucide-react";
import Hero from "@/components/home/Hero";
import ScrollText from "@/components/home/ScrollText";
import FacilityScroller from "@/components/home/FacilityScroller";
import LeaderTabs from "@/components/home/LeaderTabs";
import Reveal from "@/components/Reveal";
import Emblem from "@/components/Emblem";
import Icon from "@/components/Icon";
import PhotoMarquee from "@/components/photos/PhotoMarquee";
import { Sparkle } from "@/components/Doodles";
import { Button, CtaBand, Eyebrow, SectionHeading } from "@/components/ui";
import { distances, leaders, news, streams } from "@/lib/content";
import { album, allPhotos, photo } from "@/lib/photos";
import { notices, site } from "@/lib/site";

const quickLinks = [
  { title: "Online Admission", text: "Register in minutes", href: site.links.onlineAdmission, icon: UserPlus, external: true, cls: "bg-saffron-500 text-white" },
  { title: "Yearly Planner", text: "Events at a glance", href: "/academics#planner", icon: CalendarDays, cls: "bg-gold-400 text-navy-900" },
  { title: "Downloads", text: "Circulars & disclosures", href: "/downloads", icon: Download, cls: "bg-ganga-500 text-white" },
  { title: "ERP Login", text: "Parent & staff portal", href: site.links.erpLogin, icon: LogIn, external: true, cls: "bg-plum-400 text-navy-900" },
];

const marqueeWords = ["Knowledge", "Values", "Discipline", "Creativity", "Compassion", "Confidence", "Patriotism", "Service"];

export default function Home() {
  const featuredAlbums = ["janmashtami", "independence-day", "teachers-day", "rakhi", "annual-result", "ptm", "writing", "science-lab"].map(album);
  const stripA = [142, 92, 173, 57, 67, 123, 13, 88, 165, 99, 46, 71, 131, 7].map(photo);
  const stripB = [170, 33, 113, 94, 48, 174, 135, 120, 22, 162, 107, 3, 177, 145].map(photo);

  return (
    <>
      <Hero />

      {/* Values & notice bands */}
      <div className="relative z-10 overflow-hidden">
        <div className="bg-navy-900 py-5">
          <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
            {[...marqueeWords, ...marqueeWords].map((w, i) => (
              <span key={i} className="flex items-center gap-10 font-display text-2xl font-semibold tracking-tight text-white/90 sm:text-3xl">
                {w} <Sparkle className="h-3.5 w-3.5 text-gold-400" />
              </span>
            ))}
          </div>
        </div>
        <div className="border-b border-cream-200 bg-white py-3">
          <div className="flex w-max animate-marquee-rev items-center gap-10 whitespace-nowrap">
            {[...notices, ...notices].map((n, i) => (
              <span key={i} className="flex items-center gap-3 text-sm font-medium text-navy-800">
                <span className="rounded-full bg-saffron-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-saffron-600">Notice</span> {n}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Statement */}
      <section id="welcome" className="container-x scroll-mt-24 py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[220px_1fr]">
          <Reveal>
            <Eyebrow>Welcome</Eyebrow>
            <p className="mt-4 font-hand text-2xl leading-tight text-muted">About Haridwar DPS</p>
          </Reveal>
          <div>
            <ScrollText
              className="font-display text-3xl font-bold leading-[1.15] tracking-tight text-navy-900 sm:text-5xl"
              text="Founded under the blessings of *Maa *Ganga by Shri Rajesh Swarup Ji Maharaj, Haridwar DPS prepares young people for the CBSE Board Examinations and for life. The secondary years are where *ambition meets *character, and every student learns to lead with knowledge, discipline and *values."
            />
            <Reveal className="mt-10 flex flex-wrap gap-4">
              <Button href="/about">Read Our Story</Button>
              <Button href="/about/vision-mission" variant="outline">Vision &amp; Mission</Button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Bento */}
      <section className="container-x pb-24 lg:pb-32">
        <SectionHeading eyebrow="Why Haridwar DPS" title={<>Built for <span className="italic text-saffron-500">serious learners</span></>} />
        <div className="mt-12 grid auto-rows-[minmax(13rem,auto)] gap-5 md:grid-cols-4">
          <Reveal className="md:col-span-2 md:row-span-2">
            <Link href="/about/motto" className="group relative flex h-full min-h-[24rem] flex-col justify-between overflow-hidden rounded-[2rem] bg-navy-900 p-8 text-white">
              <div className="absolute inset-0 bg-grain" />
              <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-mandala animate-spin-slow" />
              <Emblem className="relative h-24 w-24 transition duration-700 group-hover:rotate-[360deg]" uid="bento" />
              <div className="relative">
                <span className="font-hand text-2xl text-gold-400">Our motto</span>
                <p className="mt-1 font-display text-5xl font-extrabold leading-[0.95] sm:text-6xl">
                  Service <span className="italic text-saffron-400">before</span> Self
                </p>
                <p className="mt-4 max-w-md text-white/65">The joy lies in giving, not in receiving. Serving others is a way of serving God.</p>
              </div>
              <ArrowUpRight className="absolute right-8 top-8 h-8 w-8 text-gold-400 transition group-hover:rotate-45" />
            </Link>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="flex h-full flex-col justify-between rounded-[2rem] bg-saffron-500 p-7 text-white">
              <Award className="h-9 w-9" />
              <div>
                <div className="font-display text-3xl font-extrabold">CBSE</div>
                <div className="text-sm text-white/85">Affiliation No. {site.cbse.affiliation} · School Code {site.cbse.schoolCode}</div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-ganga-600 p-7 text-white">
              <Image src={photo(2).src} alt="Haridwar DPS campus entrance" fill sizes="(min-width: 768px) 25vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ganga-600 via-ganga-600/60 to-ganga-600/10" />
              <Leaf className="relative h-9 w-9" />
              <div className="relative">
                <div className="font-display text-2xl font-extrabold leading-tight">Green, pollution-free campus</div>
                <div className="mt-1 text-sm text-white/85">On the Haridwar–Laksar Road</div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-2">
            <div className="relative grid h-full overflow-hidden rounded-[2rem] border border-cream-200 bg-white sm:grid-cols-2">
              <div className="flex flex-col justify-between gap-6 p-7">
                <Palette className="h-9 w-9 text-plum-500" />
                <div>
                  <div className="font-display text-2xl font-extrabold text-navy-900">Art-integrated learning, as per NEP</div>
                  <div className="mt-1 max-w-md text-muted">Modern skills and creativity woven into every subject, with labs and digital facilities.</div>
                </div>
              </div>
              <div className="relative min-h-48">
                <Image src={photo(67).src} alt="Handmade rakhis crafted by students" fill sizes="(min-width: 768px) 25vw, 100vw" className="object-cover" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="flex h-full flex-col justify-between rounded-[2rem] bg-gold-400 p-7 text-navy-900">
              <ShieldCheck className="h-9 w-9" />
              <div>
                <div className="font-display text-2xl font-extrabold leading-tight">RFID safety</div>
                <div className="mt-1 text-sm text-navy-800">Smart ID cards for student safety and real-time location</div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] bg-plum-500 p-7 text-white">
              <Image src={photo(94).src} alt="Students performing classical dance" fill sizes="(min-width: 768px) 25vw, 100vw" className="object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
              <Trophy className="relative h-9 w-9 text-gold-400" />
              <div className="relative">
                <div className="font-display text-2xl font-extrabold leading-tight">Sports, yoga &amp; culture</div>
                <div className="mt-1 text-sm text-white/80">Games, dance and festivals for all-round growth</div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="md:col-span-2">
            <Link href="/academics/secondary" className="group flex h-full flex-col justify-between rounded-[2rem] bg-saffron-100 p-7 text-navy-900 transition hover:bg-saffron-500 hover:text-white">
              <div className="flex items-start justify-between">
                <GraduationCap className="h-9 w-9 text-saffron-600 transition group-hover:text-white" />
                <ArrowUpRight className="h-6 w-6 transition group-hover:rotate-45" />
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold leading-tight">Board-exam focused, Classes IX–XII</div>
                <div className="mt-1 text-sm opacity-80">Periodic tests, half-yearly, pre-board and annual examinations</div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Streams */}
      <section className="relative overflow-hidden bg-cream-100 py-24 lg:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Senior Secondary · Classes XI–XII"
              title={<>Choose <span className="italic text-saffron-500">your path</span></>}
              text="Three streams, one standard of excellence. Students choose the path that fits their strengths and ambitions."
            />
            <Reveal><Button href="/academics/secondary#streams" variant="outline">Compare streams</Button></Reveal>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {streams.map((st, i) => (
              <Reveal key={st.name} delay={i * 0.1}>
                <Link
                  href="/academics/secondary#streams"
                  className={`group relative flex h-full min-h-[22rem] flex-col justify-between overflow-hidden rounded-[2rem] p-8 transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-navy-900/20 ${
                    ["bg-navy-900 text-white", "bg-white text-navy-900", "bg-ganga-600 text-white"][i]
                  }`}
                >
                  <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-current opacity-10 transition duration-700 group-hover:scale-125" />
                  <div className="relative flex items-start justify-between">
                    <span className="font-display text-sm font-bold uppercase tracking-[0.2em] opacity-60">0{i + 1}</span>
                    <Icon name={st.icon} className="h-9 w-9 opacity-90" />
                  </div>
                  <div className="relative">
                    <div className="text-xs font-bold uppercase tracking-[0.18em] opacity-60">{st.tag}</div>
                    <h3 className="mt-2 font-display text-4xl font-bold">{st.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed opacity-75">{st.text}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {st.subjects.slice(0, 3).map((sub) => (
                        <span key={sub} className="rounded-full border border-current/20 px-3 py-1 text-xs font-semibold opacity-80">{sub}</span>
                      ))}
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FacilityScroller />

      {/* Leadership */}
      <section className="container-x py-24 lg:py-32">
        <SectionHeading
          eyebrow="Words of Wisdom"
          title={<>Guided by <span className="italic text-saffron-500">visionaries</span></>}
          text="Messages from the Founder, President and Principal of Haridwar DPS."
        />
        <div className="mt-12"><LeaderTabs leaders={leaders} /></div>
      </section>

      {/* Polaroid wall */}
      <section className="relative overflow-hidden bg-cream-100 py-24 lg:py-32">
        <div className="absolute inset-0 bg-dots opacity-70" />
        <div className="container-x relative">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Life at Haridwar DPS"
              title={<>Beyond the <span className="italic text-saffron-500">classroom</span></>}
              text="Assemblies, competitions, national days and festivals, where students lead, perform and grow together."
            />
            <Reveal><Button href="/gallery" variant="outline">Open Gallery</Button></Reveal>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {featuredAlbums.map((a, i) => (
              <Reveal key={a.slug} delay={(i % 4) * 0.08} className={i % 2 ? "md:translate-y-10" : ""}>
                <Link href={`/gallery#${a.slug}`} className="group block overflow-hidden rounded-[1.75rem] bg-white p-2 shadow-sm ring-1 ring-cream-200 transition duration-500 hover:-translate-y-1.5 hover:rotate-[-1deg] hover:shadow-2xl hover:shadow-navy-900/15">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem]">
                    <Image src={a.photos[0].src} alt={a.title} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent" />
                    <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-navy-900">{a.photos.length} photos</span>
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-200">{a.category}</span>
                      <span className="mt-1 block font-display text-lg font-bold leading-tight sm:text-xl">{a.title}</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="relative mt-28 space-y-4">
          <PhotoMarquee photos={stripA} />
          <PhotoMarquee photos={stripB} reverse />
        </div>
        <div className="container-x relative mt-10 text-center">
          <Button href="/gallery">See all {allPhotos.length} photos</Button>
        </div>
      </section>

      {/* Quick links + News */}
      <section className="container-x grid gap-14 py-24 lg:grid-cols-[1fr_1.15fr] lg:py-32">
        <div>
          <SectionHeading eyebrow="Quick Access" title={<>One click <span className="italic text-saffron-500">away</span></>} />
          <div className="mt-10 grid grid-cols-2 gap-4">
            {quickLinks.map((q, i) => (
              <Reveal key={q.title} delay={i * 0.08}>
                <a
                  href={q.href}
                  {...(q.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`group flex aspect-square flex-col justify-between rounded-[2rem] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${q.cls}`}
                >
                  <div className="flex items-start justify-between">
                    <q.icon className="h-8 w-8" />
                    <ArrowUpRight className="h-6 w-6 transition group-hover:rotate-45" />
                  </div>
                  <div>
                    <div className="font-display text-xl font-extrabold leading-tight sm:text-2xl">{q.title}</div>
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
            <Link href="/news" className="hidden shrink-0 font-bold text-saffron-600 hover:text-navy-900 sm:block">View all →</Link>
          </div>
          <div className="mt-10 divide-y-2 divide-dashed divide-cream-200 border-y-2 border-dashed border-cream-200">
            {news.slice(0, 4).map((n, i) => (
              <Reveal key={n.title} delay={i * 0.08} y={16}>
                <Link href={n.href} className="group flex items-center gap-5 py-6">
                  <span className="relative h-20 w-24 shrink-0 overflow-hidden rounded-2xl sm:h-24 sm:w-32">
                    <Image src={photo(n.image).src} alt="" fill sizes="128px" className="object-cover transition duration-700 group-hover:scale-110" />
                    <span className="absolute left-1.5 top-1.5 rounded-md bg-navy-900/80 px-1.5 py-0.5 font-display text-xs font-bold text-white">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <div className="flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-saffron-600">{n.category}</span>
                    <h3 className="mt-1 font-display text-xl font-bold text-navy-900">{n.title}</h3>
                    <p className="mt-1 line-clamp-1 text-sm text-muted">{n.text}</p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-navy-900/20 transition group-hover:bg-navy-900 group-hover:text-white">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="container-x pb-8">
        <div className="grid overflow-hidden rounded-[2.5rem] border border-cream-200 bg-white shadow-2xl shadow-navy-900/10 lg:grid-cols-2">
          <div className="p-8 sm:p-12">
            <Eyebrow>Find Us</Eyebrow>
            <h2 className="mt-5 font-display text-4xl font-extrabold leading-[1.02] tracking-tight text-navy-900 sm:text-5xl">
              Easy to reach from <span className="italic text-saffron-500">across Haridwar</span>
            </h2>
            <p className="mt-4 text-muted">{site.address.line1}, {site.address.line2}, {site.address.state}</p>
            <ol className="relative mt-8 space-y-4 border-l-2 border-dashed border-saffron-400 pl-6">
              {distances.map((d) => (
                <li key={d.place} className="relative flex items-baseline justify-between gap-4">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-saffron-500 ring-2 ring-saffron-500" />
                  <span className="font-semibold text-navy-900">{d.place}</span>
                  <span className="font-display text-xl font-extrabold text-saffron-600">{d.km} km</span>
                </li>
              ))}
            </ol>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-saffron-500"
            >
              <Navigation className="h-4 w-4" /> Get directions
            </a>
          </div>
          <div className="relative min-h-[380px] border-t border-cream-200 lg:border-l lg:border-t-0">
            <iframe
              title="Haridwar DPS location map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full bg-navy-900 px-4 py-2 text-sm font-bold text-white shadow-lg">
              <MapPin className="h-4 w-4" /> Haridwar DPS, Pherupur
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
