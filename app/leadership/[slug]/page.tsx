import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Quote } from "lucide-react";
import Reveal from "@/components/Reveal";
import Emblem from "@/components/Emblem";
import { CtaBand, PageHero } from "@/components/ui";
import { leaders } from "@/lib/content";

export function generateStaticParams() {
  return leaders.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/leadership/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const l = leaders.find((x) => x.slug === slug);
  return l ? { title: `${l.role}'s Message`, description: l.excerpt } : {};
}

export default async function LeaderPage({ params }: PageProps<"/leadership/[slug]">) {
  const { slug } = await params;
  const leader = leaders.find((l) => l.slug === slug);
  if (!leader) notFound();
  const others = leaders.filter((l) => l.slug !== slug);

  return (
    <>
      <PageHero eyebrow={`${leader.role}'s Message`} title={leader.title} crumbs={[{ label: "Leadership" }, { label: leader.role }]} />

      <section className="container-x grid gap-12 py-20 lg:grid-cols-[320px_1fr] lg:py-28">
        <Reveal>
          <aside className="sticky top-28 overflow-hidden rounded-lg bg-maroon-900 text-white">
            <div className="relative grid aspect-square place-items-center bg-[radial-gradient(circle_at_50%_30%,_#8a1620,_#3d0b10_70%)]">
              <div className="absolute inset-0 bg-grain" />
              <Emblem className="relative h-40 w-40" uid={`ldr-${leader.slug}`} />
            </div>
            <div className="p-7">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">{leader.role}</div>
              <div className="mt-2 font-display text-xl font-bold leading-snug">{leader.name}</div>
              {leader.signature?.map((s) => (
                <div key={s} className="mt-1 text-sm text-white/55">{s}</div>
              ))}
            </div>
          </aside>
        </Reveal>

        <div>
          <Reveal>
            <blockquote className="relative rounded-lg bg-gradient-to-br from-saffron-100 to-gold-200/60 p-8 sm:p-10">
              <Quote className="h-10 w-10 text-saffron-500" />
              <p className="mt-4 font-display text-2xl italic leading-snug text-maroon-900 sm:text-3xl">{leader.excerpt}</p>
            </blockquote>
          </Reveal>

          {leader.quote && (
            <Reveal delay={0.1}>
              <div className="mt-10 flex flex-wrap items-center gap-6 rounded-lg border border-gold-400/40 bg-white p-8">
                <span className="font-deva text-6xl text-saffron-600">{leader.quote.deva}</span>
                <div>
                  <div className="font-display text-2xl font-bold text-maroon-900">{leader.quote.roman}</div>
                  <div className="text-muted">“{leader.quote.meaning}”, a call from the Vedas</div>
                </div>
              </div>
            </Reveal>
          )}

          <Reveal delay={0.15} className="prose-school mt-10">
            {leader.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </Reveal>

          <div className="mt-14 grid gap-4 sm:grid-cols-2">
            {others.map((o) => (
              <Link key={o.slug} href={`/leadership/${o.slug}`} className="group flex items-center justify-between rounded-lg border border-sandal-200 bg-white p-6 transition hover:border-saffron-400 hover:shadow-lg">
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.18em] text-saffron-600">Read next</div>
                  <div className="mt-1 font-display text-lg font-bold text-maroon-900">{o.role}&apos;s Message</div>
                </div>
                <ArrowRight className="h-5 w-5 text-maroon-900 transition group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
