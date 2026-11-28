import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Atom, Brush, CalendarDays, CalendarHeart, ClipboardList, Download, Microscope, Users } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CtaBand, Note, PageHero, SectionHeading } from "@/components/ui";
import PhotoGrid from "@/components/photos/PhotoGrid";
import { album, photo } from "@/lib/photos";

export const metadata: Metadata = { title: "Academics", description: "CBSE curriculum, academic calendar, yearly planner and holidays at Haridwar DPS." };

const stages = [
  { name: "Pre-Primary", classes: "Nursery · LKG · UKG", text: "Play-based, joyful learning that builds language, numeracy, motor skills and confidence.", color: "from-saffron-400 to-rose-400" },
  { name: "Primary", classes: "Classes I – V", text: "Strong foundations in literacy and numeracy through activity-based, art-integrated learning.", color: "from-gold-400 to-saffron-500" },
  { name: "Middle", classes: "Classes VI – VIII", text: "Enquiry-led learning in science, mathematics, languages and social sciences with lab work.", color: "from-ganga-500 to-emerald-500" },
  { name: "Secondary & Senior", classes: "Classes IX – XII", text: "Focused CBSE board-exam preparation, with Science, Commerce and Humanities streams in Classes XI–XII.", color: "from-navy-600 to-indigo-500" },
];

const approach = [
  { icon: Brush, title: "Art-Integrated Learning", text: "In line with NEP, art is used as a medium to teach concepts across subjects." },
  { icon: Microscope, title: "Scientific Temper", text: "Composite science and maths labs encourage observation, questioning and experiment." },
  { icon: Atom, title: "Digital Classrooms", text: "Computer labs and digital facilities prepare students for a technology-driven world." },
  { icon: Users, title: "Parents as Partners", text: "Regular communication through the almanac, PTA and ERP portal." },
];

const resources = [
  { icon: CalendarDays, id: "planner", title: "Yearly Planner", text: "Month-wise plan of events, activities and examinations.", href: "https://dpspherupur.com/yearlyplanner.php" },
  { icon: CalendarHeart, id: "holidays", title: "List of Holidays", text: "Festivals and holidays for the academic session.", href: "https://dpspherupur.com/holiday.php" },
  { icon: ClipboardList, id: "exams", title: "Examinations", text: "Periodic tests, half-yearly and annual examination schedules.", href: "/downloads" },
  { icon: Download, id: "downloads", title: "Download Section", text: "Circulars, book lists and CBSE disclosures.", href: "/downloads" },
];

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Excellence in learning, guided by values"
        text="A CBSE curriculum taught with care, creativity and a spirit of enquiry, from Nursery onwards."
        crumbs={[{ label: "Academics" }]}
       image={photo(13)} />

      <section className="container-x py-20 lg:py-28">
        <SectionHeading eyebrow="Learning Stages" title="A journey from Nursery to Class XII" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stages.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.1}>
              <div className="group h-full overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-cream-200 transition hover:-translate-y-2 hover:shadow-2xl">
                <div className={`h-2 bg-gradient-to-r ${s.color}`} />
                <div className="p-7">
                  <div className="font-display text-5xl font-bold text-cream-200 transition group-hover:text-saffron-100">0{i + 1}</div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-navy-900">{s.name}</h3>
                  <div className="mt-1 text-sm font-semibold text-saffron-600">{s.classes}</div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{s.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10">
          <Link
            href="/academics/secondary"
            className="group flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-navy-900 p-8 text-white transition hover:bg-navy-800 sm:flex-row sm:items-center sm:p-10"
          >
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">Classes IX – XII</div>
              <div className="mt-2 font-display text-3xl font-bold">Secondary &amp; Senior Secondary</div>
              <p className="mt-2 max-w-2xl text-white/65">Streams, CBSE board-exam preparation, labs and guidance for older students.</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gold-400 px-6 py-3.5 font-semibold text-navy-950">
              Explore <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
            </span>
          </Link>
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
        <div className="absolute inset-0 bg-grain" />
        <div className="container-x relative">
          <SectionHeading light center eyebrow="Our Approach" title="How we teach" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur transition hover:border-gold-400/50 hover:bg-white/10">
                  <a.icon className="h-9 w-9 text-gold-400" />
                  <h3 className="mt-5 font-display text-lg font-bold">{a.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-20 lg:py-28">
        <SectionHeading eyebrow="Learning in Action" title={<>A day in our <span className="italic text-saffron-500">classrooms</span></>} text="Focused classwork, lab experiments, reading time for our youngest learners and a writing competition for the older ones." />
        <div className="mt-12">
          <PhotoGrid
            photos={[...album("classrooms").photos, ...album("story-books").photos, ...album("science-lab").photos.slice(0, 4), ...album("writing").photos.slice(0, 4)]}
            title="Learning at Haridwar DPS"
            limit={12}
          />
        </div>
      </section>

      <section className="container-x py-20 lg:py-28">
        <SectionHeading eyebrow="Calendar & Resources" title="Plan the year ahead" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {resources.map((r, i) => {
            const external = r.href.startsWith("http");
            const inner = (
              <>
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-saffron-100 text-saffron-600 transition group-hover:bg-saffron-500 group-hover:text-white">
                  <r.icon className="h-6 w-6" />
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-xl font-bold text-navy-900">{r.title}</h3>
                  <p className="mt-1 text-sm text-muted">{r.text}</p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-muted transition group-hover:rotate-45 group-hover:text-saffron-600" />
              </>
            );
            const cls = "group flex h-full items-center gap-5 rounded-3xl border border-cream-200 bg-white p-6 transition hover:border-saffron-400 hover:shadow-xl";
            return (
              <Reveal key={r.title} delay={(i % 2) * 0.08}>
                <div id={r.id} className="h-full scroll-mt-28">
                  {external ? (
                    <a href={r.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
                  ) : (
                    <Link href={r.href} className={cls}>{inner}</Link>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-8">
          <Note>Please verify dates in the yearly planner and holiday list with the school office, as schedules may be revised during the session.</Note>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
