import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { PageHero } from "@/components/ui";
import { photo } from "@/lib/photos";
import { site, telHref } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us", description: "Contact Haridwar DPS, Laksar Road, Pherupur, Haridwar. Phone +91 7417654001, email info@dpspherupur.com." };

export default function ContactPage() {
  const cards = [
    { icon: MapPin, title: "Visit Us", lines: [site.address.line1, site.address.line2, site.address.state] },
    { icon: Phone, title: "Call Us", lines: [...site.phones], tel: true },
    { icon: Mail, title: "Email Us", lines: [site.email], mail: true },
    { icon: Clock, title: "Office Hours", lines: ["Monday – Saturday", "During school hours"] },
  ];
  return (
    <>
      <PageHero eyebrow="Contact Us" title="We'd love to hear from you" text="Questions about admissions, fees or transport? Reach out and our team will help you." crumbs={[{ label: "Contact" }]} image={photo(2)} />

      <section className="container-x py-20 lg:py-24">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-cream-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy-900 text-gold-400"><c.icon className="h-5 w-5" /></span>
                <h3 className="mt-5 font-display text-xl font-bold text-navy-900">{c.title}</h3>
                <div className="mt-2 space-y-0.5 text-sm text-muted">
                  {c.lines.map((l) =>
                    c.tel ? <a key={l} href={telHref(l)} className="block hover:text-saffron-600">{l}</a>
                    : c.mail ? <a key={l} href={`mailto:${l}`} className="block break-all hover:text-saffron-600">{l}</a>
                    : <div key={l}>{l}</div>,
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <div className="rounded-[2rem] border border-cream-200 bg-white p-8 sm:p-10">
              <h2 className="font-display text-3xl font-bold text-navy-900">Send an enquiry</h2>
              <p className="mb-8 mt-2 text-muted">Fill in the form and we&apos;ll get back to you.</p>
              <ContactForm />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative min-h-[420px] overflow-hidden rounded-[2rem] shadow-xl ring-1 ring-cream-200">
            <iframe
              title="Map to Haridwar DPS"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
