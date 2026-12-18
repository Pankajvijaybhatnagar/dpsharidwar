import type { Metadata } from "next";
import { Download, FileText } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CtaBand, Note, PageHero } from "@/components/ui";
import { downloads } from "@/lib/content";

export const metadata: Metadata = { title: "Downloads", description: "Download circulars, examination schedules, book lists and CBSE mandatory disclosure documents." };

export default function DownloadsPage() {
  const groups = Array.from(new Set(downloads.map((d) => d.category)));
  return (
    <>
      <PageHero
        eyebrow="Download Section"
        title="Documents & resources"
        text="Examination schedules, book lists, CBSE mandatory disclosure and more."
        crumbs={[{ label: "Downloads" }]}
      />
      <section className="container-x space-y-14 py-20 lg:py-24">
        {groups.map((g) => (
          <div key={g}>
            <h2 className="font-display text-2xl font-bold text-maroon-900">{g}</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {downloads.filter((d) => d.category === g).map((d, i) => (
                <Reveal key={d.title} delay={i * 0.06} y={14}>
                  <a
                    href={d.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-lg border border-sandal-200 bg-white p-5 transition hover:border-saffron-400 hover:shadow-lg"
                  >
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-md bg-saffron-100 text-saffron-600">
                      <FileText className="h-6 w-6" />
                    </span>
                    <span className="flex-1 font-semibold text-maroon-900">{d.title}</span>
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-sandal-100 text-maroon-800 transition group-hover:bg-saffron-500 group-hover:text-white">
                      <Download className="h-4 w-4" />
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
        <Note>Mandatory public disclosure documents are published as required by CBSE. For any document not listed here, please contact the school office.</Note>
      </section>
      <CtaBand />
    </>
  );
}
