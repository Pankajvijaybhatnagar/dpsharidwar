import type { Metadata } from "next";
import { HeartHandshake, Scale, ShieldCheck } from "lucide-react";
import Reveal from "@/components/Reveal";
import { Button, CtaBand, Note, PageHero } from "@/components/ui";
import { photo } from "@/lib/photos";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Committees", description: "School Management Committee, POCSO committee and Parent Teacher Association at Haridwar DPS." };

const committees = [
  {
    id: "smc",
    icon: Scale,
    name: "School Management Committee (SMC)",
    text: "The SMC oversees the governance and smooth functioning of the school, working with the management, staff and parents to keep standards high.",
  },
  {
    id: "pocso",
    icon: ShieldCheck,
    name: "Committee Against Sexual Harassment (POCSO)",
    text: "This committee works to keep every child safe and to address any concern about harassment promptly, sensitively and confidentially. The school also has an Internal Committee (IC).",
  },
  {
    id: "pta",
    icon: HeartHandshake,
    name: "Parent Teacher Association (PTA)",
    text: "The PTA makes parents equal partners in education, bringing families and teachers together for the growth and well-being of every child.",
  },
];

export default function CommitteesPage() {
  return (
    <>
      <PageHero
        eyebrow="Governance"
        title="Committees that keep our school safe and accountable"
        crumbs={[{ label: "About", href: "/about" }, { label: "Committees" }]}
       image={photo(177)} />
      <section className="container-x space-y-6 py-20 lg:py-28">
        {committees.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.08}>
            <article id={c.id} className="grid scroll-mt-28 gap-6 rounded-[2rem] border border-cream-200 bg-white p-8 sm:grid-cols-[auto_1fr] sm:p-10">
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-navy-900 text-gold-400">
                <c.icon className="h-8 w-8" />
              </span>
              <div>
                <h2 className="font-display text-2xl font-bold text-navy-900">{c.name}</h2>
                <p className="mt-3 text-lg leading-relaxed text-muted">{c.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
        <Reveal>
          <Note>
            The current committee member lists are available from the school office. For any concern, please write to{" "}
            <a href={`mailto:${site.email}`} className="font-semibold underline">{site.email}</a> or call {site.phones[0]}.
          </Note>
        </Reveal>
        <Reveal><Button href="/contact">Contact the School</Button></Reveal>
      </section>
      <CtaBand />
    </>
  );
}
