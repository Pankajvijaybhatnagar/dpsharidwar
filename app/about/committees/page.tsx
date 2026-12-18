import type { Metadata } from "next";
import { HeartHandshake, Scale, ShieldCheck, UserRound, Users } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Corners, Divider, Lotus } from "@/components/Sacred";
import { Button, CheckList, CtaBand, Note, PageHero, SectionHeading } from "@/components/ui";
import { photo } from "@/lib/photos";
import PtaCommittee from "@/components/PtaCommittee";
import { pocso, pta } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Committees",
  description: "Child Protection & POCSO Committee, Parent-Teacher Association and School Management Committee at Haridwar DPS, Pherupur.",
};

const sections = [
  { id: "pocso", label: "Child Protection & POCSO", icon: ShieldCheck },
  { id: "pta", label: "Parent-Teacher Association", icon: HeartHandshake },
  { id: "smc", label: "School Management Committee", icon: Scale },
];

export default function CommitteesPage() {
  return (
    <>
      <PageHero
        eyebrow="Governance"
        title="Committees that keep our school safe and accountable"
        crumbs={[{ label: "About", href: "/about" }, { label: "Committees" }]}
        image={photo(177)}
      />

      {/* Jump links */}
      <nav className="container-x pt-14" aria-label="Committees">
        <div className="grid gap-4 sm:grid-cols-3">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="flex items-center gap-3 border border-sandal-200 border-l-4 border-l-maroon-700 bg-white px-5 py-4 font-semibold text-maroon-800 transition hover:border-l-saffron-500 hover:bg-gold-200/40"
            >
              <s.icon className="h-5 w-5 text-saffron-600" /> {s.label}
            </a>
          ))}
        </div>
      </nav>

      {/* POCSO */}
      <section id="pocso" className="container-x scroll-mt-20 py-20 lg:py-24">
        <SectionHeading
          eyebrow={`Academic Session ${pocso.session}`}
          title={<>Child Protection &amp; <span className="italic text-saffron-600">POCSO Committee</span></>}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="relative h-full border-4 border-double border-gold-400 bg-maroon-800 p-8 text-white sm:p-10">
              <div className="absolute inset-0 bg-jali-dark" />
              <Corners className="text-gold-400/60" />
              <div className="relative">
                <ShieldCheck className="h-10 w-10 text-gold-400" />
                <h3 className="mt-5 font-display text-3xl font-bold text-gold-200">Our Commitment to Child Safety</h3>
                <Divider className="mt-4 w-40 text-gold-400" />
                <div className="mt-5 space-y-4 leading-relaxed text-white/85">
                  {pocso.commitment.map((p) => <p key={p}>{p}</p>)}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full border border-sandal-200 bg-white">
              <div className="flex items-center gap-3 bg-maroon-700 px-6 py-4 text-white">
                <Users className="h-5 w-5 text-gold-300" />
                <h3 className="font-cinzel text-sm font-bold uppercase tracking-[0.2em]">Members</h3>
              </div>
              <ul className="divide-y divide-sandal-200">
                {pocso.members.map((m) => (
                  <li key={m.wing} className="px-6 py-5">
                    <div className="font-cinzel text-xs font-bold uppercase tracking-[0.2em] text-saffron-600">{m.wing}</div>
                    <div className="mt-2 grid gap-1.5">
                      {m.names.map((n) => (
                        <span key={n} className="flex items-center gap-2 font-display text-xl font-semibold text-maroon-800">
                          <UserRound className="h-4 w-4 text-gold-500" /> {n}
                        </span>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-3xl font-bold text-maroon-800">Objectives of the Committee</h3>
            <Divider className="-ml-1 mt-3 w-40 text-gold-500" />
            <div className="mt-6"><CheckList items={pocso.objectives} /></div>
          </div>
          <div>
            <h3 className="font-display text-3xl font-bold text-maroon-800">Complaint &amp; Reporting Mechanism</h3>
            <Divider className="-ml-1 mt-3 w-40 text-gold-500" />
            <div className="mt-6"><CheckList items={pocso.reporting} numbered /></div>
          </div>
        </div>

        <Reveal className="mt-14">
          <div className="relative border-4 border-double border-saffron-500 bg-gradient-to-br from-gold-200/70 to-saffron-100 px-8 py-12 text-center sm:px-16">
            <Corners className="text-saffron-600/50" />
            <Lotus className="mx-auto h-8 w-14 text-saffron-500" />
            <h3 className="mt-3 font-cinzel text-sm font-bold uppercase tracking-[0.26em] text-saffron-600">Our Promise</h3>
            <p className="mx-auto mt-4 max-w-3xl font-display text-2xl italic leading-relaxed text-maroon-800 sm:text-3xl">{pocso.promise}</p>
          </div>
        </Reveal>
      </section>

      {/* PTA */}
      <section id="pta" className="scroll-mt-20 bg-sandal-100 py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading center eyebrow="Parent-Teacher Association" title={<>&ldquo;{pta.tagline}&rdquo;</>} text={pta.subline} />
          <Reveal className="prose-school mx-auto mt-10 max-w-3xl">
            {pta.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
          <PtaCommittee />
        </div>
      </section>

      {/* SMC */}
      <section id="smc" className="container-x scroll-mt-20 py-20 lg:py-24">
        <Reveal>
          <article className="grid gap-6 border border-sandal-200 bg-white p-8 sm:grid-cols-[auto_1fr] sm:p-10">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-maroon-700 text-gold-300 ring-4 ring-gold-200">
              <Scale className="h-8 w-8" />
            </span>
            <div>
              <h2 className="font-display text-3xl font-bold text-maroon-800">School Management Committee (SMC)</h2>
              <p className="mt-3 text-lg leading-relaxed text-muted">
                The SMC oversees the governance and smooth functioning of the school, working with the management, staff
                and parents to keep standards high.
              </p>
            </div>
          </article>
        </Reveal>
        <div className="mt-8">
          <Note>
            For any concern, please write to{" "}
            <a href={`mailto:${site.email}`} className="font-semibold underline">{site.email}</a> or call {site.phones[0]}.
          </Note>
        </div>
        <Reveal className="mt-8"><Button href="/contact">Contact the School</Button></Reveal>
      </section>
      <CtaBand />
    </>
  );
}
