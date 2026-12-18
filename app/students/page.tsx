import type { Metadata } from "next";
import { Backpack, BookOpen, Handshake, IdCard, ShieldCheck, Smartphone, Snowflake, Sun } from "lucide-react";
import Reveal from "@/components/Reveal";
import { ZoneLayout, ZoneSection } from "@/components/ZoneLayout";
import { CheckList, CtaBand, Note, PageHero, SectionHeading } from "@/components/ui";
import Link from "next/link";
import PhotoGrid from "@/components/photos/PhotoGrid";
import { album, photo } from "@/lib/photos";
import { attendanceRules, studentGuidelines, timings } from "@/lib/content";

export const metadata: Metadata = { title: "Student Zone", description: "Student guidelines, attendance rules, uniform and school timings at Haridwar DPS." };

const icons = [IdCard, BookOpen, Backpack, Smartphone, Handshake, ShieldCheck];
const lifeAlbums = ["writing", "presentations", "assembly", "hygiene"];

const sections = [
  { id: "guidelines", label: "Guidelines to Students" },
  { id: "attendance", label: "Attendance Rules" },
  { id: "timing", label: "School Timing" },
  { id: "uniform", label: "School Uniform" },
];

export default function StudentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Student Zone"
        title="Learn, grow and shine"
        text="Guidelines, attendance rules and timings to help every student make the most of school life."
        crumbs={[{ label: "Student Zone" }]}
       image={photo(113)} />
      <ZoneLayout sections={sections}>
        <ZoneSection id="guidelines" eyebrow="Code of Conduct" title="Guidelines to Students">
          <div className="grid gap-5 sm:grid-cols-2">
            {studentGuidelines.map((g, i) => {
              const I = icons[i];
              return (
                <Reveal key={g.title} delay={(i % 2) * 0.08}>
                  <div className="group h-full rounded-lg border border-sandal-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl">
                    <span className="grid h-12 w-12 place-items-center rounded-md bg-sandal-100 text-saffron-600 transition group-hover:bg-saffron-500 group-hover:text-white">
                      <I className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-maroon-900">{g.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{g.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </ZoneSection>

        <ZoneSection id="attendance" eyebrow="Be Regular" title="Attendance Rules">
          <Reveal>
            <div className="mb-8 flex items-center gap-6 rounded-lg bg-maroon-900 p-8 text-white">
              <div className="font-display text-6xl font-bold text-gold-400">75%</div>
              <p className="text-white/75">Minimum attendance required by CBSE to appear in the Half-Yearly, Annual and Pre-Final examinations.</p>
            </div>
          </Reveal>
          <CheckList items={attendanceRules} numbered />
        </ZoneSection>

        <ZoneSection id="timing" eyebrow="Schedule" title="School Timing">
          <div className="grid gap-5 md:grid-cols-2">
            {[
              { label: "Summer", months: "April – October", icon: Sun, key: "summer" as const, cls: "from-saffron-400 to-saffron-600" },
              { label: "Winter", months: "November – March", icon: Snowflake, key: "winter" as const, cls: "from-ganga-500 to-maroon-700" },
            ].map((s, i) => (
              <Reveal key={s.label} delay={i * 0.1}>
                <div className="overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-sandal-200">
                  <div className={`flex items-center justify-between bg-gradient-to-r ${s.cls} p-6 text-white`}>
                    <div>
                      <div className="font-display text-2xl font-bold">{s.label}</div>
                      <div className="text-sm text-white/80">{s.months}</div>
                    </div>
                    <s.icon className="h-10 w-10" />
                  </div>
                  <ul className="divide-y divide-sandal-200">
                    {timings.map((t) => (
                      <li key={t.group} className="flex items-center justify-between px-6 py-5">
                        <span className="font-semibold text-maroon-900">Classes {t.group}</span>
                        <span className="font-display text-lg text-saffron-600">{t[s.key]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-6"><Note>Timings for senior classes are shared by the school office at the start of the session.</Note></div>
        </ZoneSection>

        <ZoneSection id="uniform" eyebrow="Dress Code" title="School Uniform">
          <Reveal>
            <div className="rounded-lg border border-sandal-200 bg-white p-8">
              <p className="leading-relaxed text-muted">
                Students must come to school in the complete, neat and clean prescribed uniform every day, with the
                identity card. Details of the summer and winter uniforms are given in the school almanac and are
                available from the school office.
              </p>
            </div>
          </Reveal>
        </ZoneSection>
      </ZoneLayout>
      <section className="bg-sandal-100 py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Student Life" title={<>Learning that goes <span className="italic text-saffron-500">beyond books</span></>} text="Competitions, presentations, assemblies and activities where every student gets a chance to shine." />
          <div className="mt-14 space-y-16">
            {lifeAlbums.map((slug) => {
              const a = album(slug);
              return (
                <div key={slug}>
                  <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-maroon-900 sm:text-3xl">{a.title}</h3>
                      <p className="mt-1 max-w-2xl text-muted">{a.text}</p>
                    </div>
                    <Link href={`/gallery#${slug}`} className="text-sm font-bold text-saffron-600 hover:text-maroon-900">Open album →</Link>
                  </div>
                  <PhotoGrid photos={a.photos} title={a.title} limit={8} />
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
