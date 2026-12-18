import type { Metadata } from "next";
import { FileCheck2, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Button, CheckList, CtaBand, Note, PageHero, SectionHeading } from "@/components/ui";
import { photo } from "@/lib/photos";
import { admissionDocuments, admissionRules, admissionSteps } from "@/lib/content";
import { site, telHref } from "@/lib/site";

export const metadata: Metadata = { title: "Admissions", description: "Admission process, rules and documents required for Nursery to Class XI at Haridwar DPS, Pherupur." };

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions Open"
        title="Begin your child's journey with us"
        text="Admissions are open for Nursery to Class XI. Register online or visit the school office."
        crumbs={[{ label: "Admissions" }]}
       image={photo(53)} />

      {/* Steps */}
      <section className="container-x py-20 lg:py-28">
        <SectionHeading center eyebrow="Admission Process" title="Four simple steps" />
        <div className="relative mt-16 grid gap-8 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-10 hidden h-0.5 bg-gradient-to-r from-saffron-500 via-gold-400 to-ganga-500 md:block" />
          {admissionSteps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.12}>
              <div className="relative text-center">
                <span className="relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-maroon-900 font-display text-3xl font-bold text-gold-400 ring-8 ring-sandal-50">
                  {i + 1}
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-maroon-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 flex flex-wrap justify-center gap-4">
          <Button href={site.links.onlineAdmission} external>Register Online</Button>
          <Button href="/contact" variant="outline">Enquire Now</Button>
        </Reveal>
      </section>

      <section className="bg-sandal-100 py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <SectionHeading eyebrow="Admission Rules" title="Please read before registering" />
            <div className="mt-10"><CheckList items={admissionRules} numbered /></div>
          </div>
          <div className="space-y-6">
            <Reveal>
              <div className="rounded-lg bg-maroon-900 p-8 text-white">
                <FileCheck2 className="h-10 w-10 text-gold-400" />
                <h3 className="mt-5 font-display text-2xl font-bold">Documents Required</h3>
                <ul className="mt-6 space-y-4">
                  {admissionDocuments.map((d) => (
                    <li key={d} className="flex gap-3 text-white/80">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-saffron-500" /> {d}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-lg bg-gradient-to-br from-saffron-500 to-saffron-600 p-8 text-white">
                <h3 className="font-display text-2xl font-bold">LKG / UKG Admissions</h3>
                <p className="mt-3 text-white/85">Admission to LKG and UKG is through observation and interaction. There is no written test for our youngest learners.</p>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="rounded-lg border border-sandal-200 bg-white p-8">
                <h3 className="font-display text-xl font-bold text-maroon-900">Admission Helpline</h3>
                <div className="mt-4 space-y-2">
                  {site.phones.map((p) => (
                    <a key={p} href={telHref(p)} className="flex items-center gap-3 font-semibold text-maroon-800 hover:text-saffron-600">
                      <Phone className="h-4 w-4 text-saffron-600" /> {p}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="container-x pt-16">
        <Note>
          The fee structure for the current session is available from the school office. See also the{" "}
          <a href="/parents#fees" className="font-semibold underline">fee rules</a> and{" "}
          <a href="/parents#tc" className="font-semibold underline">withdrawal policy</a> in the Parent Zone.
        </Note>
      </section>
      <CtaBand />
    </>
  );
}
