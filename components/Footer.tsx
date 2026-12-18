import Link from "next/link";
import { LogIn, Mail, MapPin, Phone } from "lucide-react";
import Emblem from "./Emblem";
import { Diya, Divider, EmblemBand, Om, TempleSkyline } from "./Sacred";
import { site, telHref } from "@/lib/site";

const columns = [
  {
    title: "Discover",
    links: [
      { label: "About Us", href: "/about" },
      { label: "School Motto", href: "/about/motto" },
      { label: "Vision & Mission", href: "/about/vision-mission" },
      { label: "The Emblem", href: "/about/logo" },
      { label: "Infrastructure", href: "/infrastructure" },
      { label: "Committees", href: "/about/committees" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Admissions", href: "/admissions" },
      { label: "Academics", href: "/academics" },
      { label: "Senior Secondary", href: "/academics/secondary" },
      { label: "Parent Zone", href: "/parents" },
      { label: "Student Zone", href: "/students" },
      { label: "Downloads", href: "/downloads" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-10 text-white">
      {/* Temple-town skyline rising out of the footer */}
      <TempleSkyline className="block h-16 w-full text-maroon-900 sm:h-24" />

      <div className="relative bg-maroon-900">
        <div className="absolute inset-0 bg-jali-dark" />

        {/* Verse */}
        <div className="container-x relative border-b border-gold-400/20 pb-12 pt-6 text-center">
          <div className="flex items-end justify-center gap-5">
            <Diya className="h-12 w-10" />
            <Om className="text-5xl text-gold-400" />
            <Diya className="h-12 w-10" />
          </div>
          <p className="mt-4 font-deva text-3xl text-gold-300 sm:text-4xl">विद्या ददाति विनयम्</p>
          <Divider className="mx-auto mt-4 w-48 text-gold-400/80" />
          <p className="mt-3 font-display text-xl italic text-white/75">Knowledge gives humility. (Hitopadesha)</p>
        </div>

        <div className="container-x relative grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-white ring-2 ring-gold-400">
                <Emblem className="h-16 w-16" />
              </span>
              <div>
                <div className="font-display text-3xl font-bold text-gold-200">Haridwar DPS</div>
                <div className="font-display text-lg italic text-white/70">{site.motto}</div>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">
              A CBSE-affiliated school under the aegis of {site.trust}, nurturing knowledge, values and
              self-confidence in the sacred land of Haridwar.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              <span className="border border-gold-400/40 px-3 py-1.5 text-gold-300">CBSE Aff. No. {site.cbse.affiliation}</span>
              <span className="border border-gold-400/40 px-3 py-1.5 text-gold-300">School Code {site.cbse.schoolCode}</span>
            </div>
          </div>

          {columns.map((c) => (
            <div key={c.title}>
              <h3 className="font-cinzel text-sm font-bold uppercase tracking-[0.2em] text-gold-400">{c.title}</h3>
              <ul className="mt-5 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.href} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rotate-45 bg-saffron-500" />
                    <Link href={l.href} className="text-sm text-white/70 transition hover:text-gold-300">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-cinzel text-sm font-bold uppercase tracking-[0.2em] text-gold-400">Reach Us</h3>
            <ul className="mt-5 space-y-4 text-sm text-white/75">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron-400" />
                <span>{site.address.line1}, {site.address.line2}, {site.address.state}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-saffron-400" />
                <span className="flex flex-col">
                  {site.phones.map((p) => <a key={p} href={telHref(p)} className="hover:text-gold-300">{p}</a>)}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-saffron-400" />
                <a href={`mailto:${site.email}`} className="hover:text-gold-300">{site.email}</a>
              </li>
              <li className="flex gap-3">
                <LogIn className="mt-0.5 h-4 w-4 shrink-0 text-saffron-400" />
                <a href={site.links.erpLogin} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">Parent / Staff ERP Login</a>
              </li>
            </ul>
            <a
              href={site.links.onlineAdmission}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-sm border-2 border-gold-400 bg-gold-400 px-5 py-2.5 text-sm font-semibold text-maroon-950 transition hover:bg-transparent hover:text-gold-300"
            >
              Apply Online
            </a>
          </div>
        </div>

        <EmblemBand />
        <div className="relative bg-maroon-950">
          <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/50 sm:flex-row">
            <span>© Haridwar DPS, Pherupur. All rights reserved.</span>
            <span>Under the aegis of {site.trust}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
