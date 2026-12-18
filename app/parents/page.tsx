import type { Metadata } from "next";
import { Bus, IndianRupee } from "lucide-react";
import Reveal from "@/components/Reveal";
import { ZoneLayout, ZoneSection } from "@/components/ZoneLayout";
import { Button, CheckList, CtaBand, Note, PageHero } from "@/components/ui";
import { album, photo } from "@/lib/photos";
import PhotoGrid from "@/components/photos/PhotoGrid";
import { duplicateDocs, feeRules, parentGuidelines, pta, tcRules } from "@/lib/content";
import PtaCommittee from "@/components/PtaCommittee";
import { Corners, Divider } from "@/components/Sacred";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Parent Zone", description: "Guidelines for parents, fee rules, PTA, transfer certificate and transport information at Haridwar DPS." };

const sections = [
  { id: "guidelines", label: "Guidelines for Parents" },
  { id: "fees", label: "Fee Rules" },
  { id: "pta", label: "Parent-Teacher Association" },
  { id: "tc", label: "TC & Withdrawals" },
  { id: "transport", label: "Transport" },
];

export default function ParentsPage() {
  return (
    <>
      <PageHero
        eyebrow="Parent Zone"
        title="Partners in your child's education"
        text="Parents are equal partners at Haridwar DPS. Here you'll find the guidelines, rules and information you need."
        crumbs={[{ label: "Parent Zone" }]}
       image={photo(33)} />
      <ZoneLayout sections={sections}>
        <ZoneSection id="guidelines" eyebrow="Together for every child" title="Guidelines for Parents">
          <CheckList items={parentGuidelines} />
        </ZoneSection>

        <ZoneSection id="fees" eyebrow="Accounts" title="School Fee Rules">
          <div className="grid gap-5 sm:grid-cols-3">
            {[
              { when: "Before the 10th", fee: "No late fee", tone: "bg-ganga-100 text-ganga-600" },
              { when: "10th – 20th", fee: "₹50 late fee", tone: "bg-gold-200/60 text-gold-500" },
              { when: "20th – 30th", fee: "₹150 late fee", tone: "bg-saffron-100 text-saffron-600" },
            ].map((t, i) => (
              <Reveal key={t.when} delay={i * 0.08}>
                <div className="rounded-lg border border-sandal-200 bg-white p-6">
                  <span className={`inline-grid h-11 w-11 place-items-center rounded-xl ${t.tone}`}><IndianRupee className="h-5 w-5" /></span>
                  <div className="mt-4 text-sm font-medium text-muted">{t.when}</div>
                  <div className="font-display text-2xl font-bold text-maroon-900">{t.fee}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-6"><CheckList items={feeRules.points} /></div>
          <div className="mt-6"><Note>{feeRules.note}</Note></div>
        </ZoneSection>

        <ZoneSection id="pta" eyebrow="Community" title="Parent-Teacher Association">
          <Reveal>
            <div className="relative border-4 border-double border-gold-400 bg-maroon-800 p-8 text-white sm:p-10">
              <div className="absolute inset-0 bg-jali-dark" />
              <Corners className="text-gold-400/60" />
              <div className="relative">
                <p className="font-display text-3xl font-bold italic leading-snug text-gold-200">“{pta.tagline}”</p>
                <p className="mt-3 font-cinzel text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">{pta.subline}</p>
                <Divider className="mt-5 w-40 text-gold-400" />
                <div className="mt-5 space-y-4 text-lg leading-relaxed text-white/85">
                  {pta.paragraphs.map((p) => <p key={p}>{p}</p>)}
                </div>
              </div>
            </div>
          </Reveal>
          <h3 className="mt-10 font-display text-2xl font-bold text-maroon-900">PTA Committee</h3>
          <div className="-mt-6"><PtaCommittee /></div>
          <div className="mt-10">
            <h3 className="font-display text-2xl font-bold text-maroon-900">Parent–Teacher Meeting</h3>
            <p className="mt-2 text-muted">{album("ptm").text}</p>
            <div className="mt-6">
              <PhotoGrid photos={album("ptm").photos} title="Parent–Teacher Meeting" limit={6} cols="columns-2 md:columns-3" />
            </div>
          </div>
        </ZoneSection>

        <ZoneSection id="tc" eyebrow="Records" title="Transfer Certificate & Withdrawals">
          <CheckList items={tcRules} />
          <div className="mt-8 overflow-hidden rounded-lg border border-sandal-200 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-maroon-900 text-white">
                  <tr>
                    {["Document", "Fee", "Issued", "Requirements"].map((h) => (
                      <th key={h} className="px-5 py-4 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {duplicateDocs.map((d) => (
                    <tr key={d.item} className="border-t border-sandal-200 align-top">
                      <td className="px-5 py-4 font-semibold text-maroon-900">{d.item}</td>
                      <td className="px-5 py-4 font-semibold text-saffron-600">{d.fee}</td>
                      <td className="px-5 py-4 text-muted">{d.time}</td>
                      <td className="px-5 py-4 text-muted">{d.needs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </ZoneSection>

        <ZoneSection id="transport" eyebrow="Safe Commute" title="Transport">
          <Reveal>
            <div className="flex flex-col gap-6 rounded-lg border border-sandal-200 bg-white p-8 sm:flex-row sm:items-center">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-md bg-saffron-500 text-white"><Bus className="h-8 w-8" /></span>
              <div className="flex-1">
                <p className="leading-relaxed text-muted">
                  School transport is available for students from Haridwar and the surrounding areas. For routes,
                  stops, charges and transport rules, please contact the school transport desk.
                </p>
              </div>
              <Button href="/contact">Contact Us</Button>
            </div>
          </Reveal>
          <div className="mt-6">
            <Note>
              Parents can track updates, circulars and fee details on the{" "}
              <a href={site.links.erpLogin} target="_blank" rel="noopener noreferrer" className="font-semibold underline">school ERP portal</a>.
            </Note>
          </div>
        </ZoneSection>
      </ZoneLayout>
      <CtaBand />
    </>
  );
}
