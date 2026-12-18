import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Check, Compass, FlaskConical, GraduationCap, Library, Monitor, Sigma, Target } from "lucide-react";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import { Button, CtaBand, Note, PageHero, SectionHeading } from "@/components/ui";
import { photo } from "@/lib/photos";
import { assessments, secondaryJourney, secondaryStages, streams } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Secondary & Senior Secondary (Classes IX–XII)",
  description:
    "Secondary and Senior Secondary education at Haridwar DPS, Pherupur: Science, Commerce and Humanities streams, CBSE board examination preparation, labs and guidance for Classes IX–XII.",
};

const streamTone = [
  { card: "bg-maroon-900 text-white", chip: "bg-white/10 text-gold-400", sub: "text-white/70", rule: "border-white/10", dot: "bg-gold-400" },
  { card: "bg-white text-maroon-900 ring-1 ring-sandal-200", chip: "bg-saffron-100 text-saffron-600", sub: "text-muted", rule: "border-sandal-200", dot: "bg-saffron-500" },
  { card: "bg-ganga-600 text-white", chip: "bg-white/10 text-white", sub: "text-white/75", rule: "border-white/15", dot: "bg-gold-400" },
];

const labs = [
  { icon: FlaskConical, name: "Composite Science Lab", text: "Physics, chemistry and biology practicals as required by the CBSE curriculum." },
  { icon: Sigma, name: "Mathematics Lab", text: "Activities and models that make abstract concepts concrete." },
  { icon: Monitor, name: "Computer Lab", text: "Hands-on computing and digital skills for a technology-driven world." },
  { icon: Library, name: "Library", text: "Reference books and a quiet space for focused, independent study." },
];

export default function SecondaryPage() {
  return (
    <>
      <PageHero
        eyebrow="Classes IX – XII"
        title="Secondary & Senior Secondary"
        text="Rigorous CBSE academics, focused board-exam preparation and the guidance to choose the right path, all grounded in the values of Haridwar DPS."
        crumbs={[{ label: "Academics", href: "/academics" }, { label: "Secondary & Senior Secondary" }]}
       image={photo(22)} />

      {/* Key facts */}
      <section className="container-x -mt-2 pt-16">
        <div className="grid overflow-hidden rounded-lg bg-maroon-900 text-white sm:grid-cols-2 lg:grid-cols-4">
          {[
            { k: "Board", v: "CBSE, New Delhi", s: `Affiliation No. ${site.cbse.affiliation}` },
            { k: "Classes", v: "IX – XII", s: "Secondary & Senior Secondary" },
            { k: "Streams", v: "3 pathways", s: "Science · Commerce · Humanities" },
            { k: "Attendance", v: "75% minimum", s: "Required to appear in examinations" },
          ].map((f, i) => (
            <Reveal key={f.k} delay={i * 0.06} className="border-white/10 p-7 sm:border-r last:border-r-0">
              <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-400">{f.k}</div>
              <div className="mt-2 font-display text-2xl font-bold">{f.v}</div>
              <div className="mt-1 text-sm text-white/60">{f.s}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Two stages */}
      <section className="container-x py-20 lg:py-28">
        <SectionHeading
          eyebrow="Two Stages"
          title={<>Four years that shape <span className="italic text-saffron-500">a future</span></>}
          text="The secondary years are where ambition meets character. Each stage has a clear purpose and its own CBSE Board Examination."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {secondaryStages.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.1}>
              <article className="relative h-full overflow-hidden rounded-lg border border-sandal-200 bg-white p-8 sm:p-10">
                <span className="absolute -right-4 -top-8 font-display text-[9rem] font-bold leading-none text-sandal-100">
                  {i === 0 ? "IX–X" : "XI–XII"}
                </span>
                <div className="relative">
                  <div className="text-sm font-bold uppercase tracking-[0.18em] text-saffron-600">{s.classes}</div>
                  <h3 className="mt-2 font-display text-3xl font-bold text-maroon-900">{s.name}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{s.text}</p>
                  <ul className="mt-6 space-y-3">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-3 text-ink">
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ganga-100 text-ganga-600">
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Journey */}
      <section className="relative overflow-hidden bg-maroon-950 py-20 text-white lg:py-28">
        <div className="absolute inset-0 bg-grain" />
        <div className="container-x relative">
          <SectionHeading light center eyebrow="The Journey" title="From Class IX to higher education" />
          <ol className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
            <span className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-gold-400/0 via-gold-400/60 to-gold-400/0 md:block" />
            {secondaryJourney.map((j, i) => (
              <Reveal key={j.step} delay={i * 0.1}>
                <li className="relative text-center">
                  <span
                    className={`relative mx-auto grid h-16 w-16 place-items-center rounded-full font-display text-xl font-bold ring-8 ring-maroon-950 ${
                      j.step === "X" || j.step === "XII" ? "bg-gold-400 text-maroon-950" : "bg-maroon-800 text-white"
                    }`}
                  >
                    {j.step}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold">{j.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{j.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <p className="mt-12 text-center text-sm text-white/50">
            <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-gold-400 align-middle" />
            CBSE Board Examination years
          </p>
        </div>
      </section>

      {/* Streams */}
      <section id="streams" className="container-x scroll-mt-28 py-20 lg:py-28">
        <SectionHeading
          eyebrow="Senior Secondary Streams"
          title={<>Choose <span className="italic text-saffron-500">your path</span></>}
          text="In Class XI, students choose the stream that best matches their interests, strengths and goals."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {streams.map((s, i) => {
            const t = streamTone[i];
            return (
              <Reveal key={s.name} delay={i * 0.1}>
                <article className={`flex h-full flex-col rounded-lg p-8 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-maroon-900/15 ${t.card}`}>
                  <div className="flex items-start justify-between">
                    <span className={`grid h-14 w-14 place-items-center rounded-md ${t.chip}`}>
                      <Icon name={s.icon} className="h-7 w-7" />
                    </span>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${t.chip}`}>{s.tag}</span>
                  </div>
                  <h3 className="mt-6 font-display text-3xl font-bold">{s.name}</h3>
                  <p className={`mt-2 leading-relaxed ${t.sub}`}>{s.text}</p>

                  <div className={`mt-6 border-t pt-6 ${t.rule}`}>
                    <div className="text-xs font-bold uppercase tracking-[0.18em] opacity-70">Typical subjects</div>
                    <ul className="mt-3 space-y-2">
                      {s.subjects.map((sub) => (
                        <li key={sub} className="flex items-center gap-2.5 text-sm">
                          <span className={`h-1.5 w-1.5 rounded-full ${t.dot}`} /> {sub}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`mt-6 border-t pt-6 ${t.rule}`}>
                    <div className="text-xs font-bold uppercase tracking-[0.18em] opacity-70">Leads towards</div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {s.paths.map((p) => (
                        <span key={p} className={`rounded-full px-3 py-1 text-xs font-semibold ${t.chip}`}>{p}</span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-8">
          <Note>
            Subject combinations shown are typical CBSE options. The streams and electives offered in the current session
            are confirmed by the school office at the time of admission to Class XI.
          </Note>
        </div>
      </section>

      {/* Exams */}
      <section className="bg-sandal-100 py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Board Exam Readiness"
              title={<>Prepared, step by <span className="italic text-saffron-500">step</span></>}
              text="A structured cycle of assessment builds confidence well before the CBSE Board Examinations."
            />
            <Reveal className="mt-8 rounded-lg bg-maroon-900 p-7 text-white">
              <div className="flex items-center gap-4">
                <span className="font-display text-5xl font-bold text-gold-400">75%</span>
                <p className="text-sm text-white/70">
                  Minimum attendance required by CBSE to appear in the Half-Yearly, Pre-Final and Annual examinations.
                </p>
              </div>
            </Reveal>
          </div>
          <ol className="space-y-4">
            {assessments.map((a, i) => (
              <Reveal key={a.name} delay={i * 0.08} y={16}>
                <li className="flex gap-5 rounded-lg border border-sandal-200 bg-white p-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-saffron-100 font-display text-lg font-bold text-saffron-600">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-maroon-900">{a.name}</h3>
                    <p className="mt-1 text-muted">{a.text}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Labs & guidance */}
      <section className="container-x py-20 lg:py-28">
        <SectionHeading eyebrow="Learning Resources" title="Labs and spaces for serious study" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {labs.map((l, i) => (
            <Reveal key={l.name} delay={i * 0.08}>
              <div className="h-full rounded-lg border border-sandal-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-maroon-900/10">
                <l.icon className="h-8 w-8 text-saffron-500" />
                <h3 className="mt-5 font-display text-lg font-bold text-maroon-900">{l.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{l.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {[
            { icon: Compass, title: "Stream guidance", text: "Teachers help students and parents make informed choices about streams and subjects at the end of Class X." },
            { icon: Target, title: "Discipline & focus", text: "Clear expectations on attendance, punctuality and conduct create an environment for serious study." },
            { icon: GraduationCap, title: "Values for life", text: "Our motto, Service Before Self, shapes young adults of character as well as achievement." },
          ].map((g, i) => (
            <Reveal key={g.title} delay={i * 0.1}>
              <div className="flex h-full gap-5 rounded-lg bg-gold-200/50 p-7">
                <g.icon className="h-8 w-8 shrink-0 text-gold-500" />
                <div>
                  <h3 className="font-display text-xl font-bold text-maroon-900">{g.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{g.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Admission to XI */}
      <section className="container-x">
        <Reveal>
          <div className="grid items-center gap-8 rounded-lg border border-sandal-200 bg-white p-8 sm:p-12 lg:grid-cols-[1fr_auto]">
            <div className="flex gap-5">
              <CalendarCheck className="h-10 w-10 shrink-0 text-saffron-500" />
              <div>
                <h2 className="font-display text-3xl font-bold text-maroon-900">Admission to Class XI</h2>
                <p className="mt-2 max-w-2xl text-muted">
                  Admissions are open up to Class XI. Registration does not guarantee admission. Seats are confirmed after
                  the written test / interaction and subject to availability.{" "}
                  <Link href="/admissions" className="font-semibold text-saffron-600 underline-offset-4 hover:underline">
                    See admission rules <ArrowRight className="inline h-4 w-4" />
                  </Link>
                </p>
              </div>
            </div>
            <Button href={site.links.onlineAdmission} external>Register Online</Button>
          </div>
        </Reveal>
      </section>

      <CtaBand />
    </>
  );
}
