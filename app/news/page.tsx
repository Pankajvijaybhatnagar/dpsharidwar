import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CtaBand, PageHero } from "@/components/ui";
import { news } from "@/lib/content";
import { photo } from "@/lib/photos";

export const metadata: Metadata = { title: "News & Events", description: "Latest news, announcements and events from Haridwar DPS, Pherupur." };

export default function NewsPage() {
  const [featured, ...rest] = news;
  const fp = photo(featured.image);
  return (
    <>
      <PageHero eyebrow="News & Events" title="What's happening at school" crumbs={[{ label: "News & Events" }]} image={photo(138)} />
      <section className="container-x py-20 lg:py-24">
        <Reveal>
          <Link href={featured.href} className="group grid overflow-hidden rounded-[2.5rem] bg-navy-900 text-white lg:grid-cols-2">
            <div className="relative min-h-72 overflow-hidden">
              <Image src={fp.src} alt={featured.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute left-6 top-6 rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-saffron-600">Featured</span>
            </div>
            <div className="p-8 sm:p-12">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">{featured.category}</span>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">{featured.title}</h2>
              <p className="mt-4 text-lg text-white/70">{featured.text}</p>
              <span className="mt-8 inline-flex items-center gap-2 font-semibold text-gold-400">Read more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
            </div>
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((n, i) => {
            const p = photo(n.image);
            return (
              <Reveal key={n.title} delay={(i % 3) * 0.08}>
                <Link href={n.href} className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-cream-200 bg-white transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={p.src} alt={n.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold uppercase tracking-widest text-saffron-600">{n.category}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-display text-xl font-bold text-navy-900 group-hover:text-saffron-600">{n.title}</h3>
                    <p className="mt-3 flex-1 text-muted">{n.text}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-900">
                      {n.href.startsWith("/gallery") ? "View photos" : "Read more"} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
