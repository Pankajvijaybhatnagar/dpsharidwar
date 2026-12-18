"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Camera } from "lucide-react";
import PhotoGrid from "./PhotoGrid";
import type { Album } from "@/lib/photos";

/** The full photo gallery: album index, category filter, and every album's photos. */
export default function AlbumGallery({ albums }: { albums: Album[] }) {
  const cats = ["All", ...Array.from(new Set(albums.map((a) => a.category)))];
  const [active, setActive] = useState("All");
  const shown = active === "All" ? albums : albums.filter((a) => a.category === active);

  return (
    <>
      {/* Album index */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {albums.map((a) => (
          <a
            key={a.slug}
            href={`#${a.slug}`}
            onClick={() => setActive("All")}
            className="group relative aspect-[4/3] overflow-hidden rounded-md bg-maroon-900"
          >
            <Image src={a.photos[0].src} alt={a.title} fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover opacity-80 transition duration-700 group-hover:scale-110 group-hover:opacity-100" />
            <span className="absolute inset-0 bg-gradient-to-t from-maroon-950/90 via-maroon-950/20 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 p-3 text-left text-white">
              <span className="block font-display text-sm font-bold leading-tight sm:text-base">{a.title}</span>
              <span className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-gold-200">
                <Camera className="h-3 w-3" /> {a.photos.length} photo{a.photos.length > 1 ? "s" : ""}
              </span>
            </span>
          </a>
        ))}
      </div>

      {/* Filter */}
      <div className="sticky top-12 z-30 -mx-4 mt-16 bg-sandal-50/90 px-4 py-4 backdrop-blur">
        <div className="flex flex-wrap justify-center gap-2" role="tablist">
          {cats.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={active === c}
              onClick={() => setActive(c)}
              className={`relative rounded-full border-2 px-5 py-2.5 text-sm font-bold transition ${
                active === c ? "border-maroon-900 text-white" : "border-maroon-900/15 bg-white text-maroon-900 hover:border-maroon-900"
              }`}
            >
              {active === c && (
                <motion.span layoutId="album-pill" className="absolute inset-0 rounded-full bg-maroon-900" transition={{ type: "spring", damping: 26, stiffness: 300 }} />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Albums */}
      <div className="mt-10 space-y-24">
        <AnimatePresence mode="popLayout">
          {shown.map((a) => (
            <motion.section
              key={a.slug}
              id={a.slug}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="scroll-mt-40"
            >
              <div className="mb-8 flex flex-col justify-between gap-4 border-b-2 border-dashed border-sandal-200 pb-6 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-saffron-600">{a.category}</span>
                  <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-maroon-900 sm:text-4xl">{a.title}</h2>
                  <p className="mt-2 text-muted">{a.text}</p>
                </div>
                <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-maroon-900 px-4 py-2 text-sm font-bold text-white">
                  <Camera className="h-4 w-4 text-gold-400" /> {a.photos.length} photo{a.photos.length > 1 ? "s" : ""}
                </span>
              </div>
              <PhotoGrid photos={a.photos} title={a.title} limit={12} />
            </motion.section>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
