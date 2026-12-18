"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand, Images } from "lucide-react";
import Lightbox from "./Lightbox";
import type { Photo } from "@/lib/photos";

/**
 * Masonry grid of photos with a built-in lightbox.
 * `limit` shows the first N with a "show all" button, so every photo stays reachable.
 */
export default function PhotoGrid({
  photos,
  title,
  limit,
  cols = "columns-2 md:columns-3 lg:columns-4",
}: {
  photos: Photo[];
  title?: string;
  limit?: number;
  cols?: string;
}) {
  const [open, setOpen] = useState<number | null>(null);
  const [all, setAll] = useState(false);
  const shown = limit && !all ? photos.slice(0, limit) : photos;

  return (
    <>
      <div className={`${cols} gap-4 [&>*]:mb-4`}>
        {shown.map((p, i) => (
          <button
            key={p.src}
            onClick={() => setOpen(i)}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-md bg-sandal-100 ring-1 ring-sandal-200"
            aria-label={`Open photo ${i + 1}${title ? ` of ${title}` : ""}`}
          >
            <Image
              src={p.src}
              alt={p.alt}
              width={p.w}
              height={p.h}
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
              className="h-auto w-full transition duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-maroon-950/0 transition group-hover:bg-maroon-950/30" />
            <span className="absolute right-3 top-3 grid h-9 w-9 scale-75 place-items-center rounded-full bg-white/90 text-maroon-900 opacity-0 transition group-hover:scale-100 group-hover:opacity-100">
              <Expand className="h-4 w-4" />
            </span>
          </button>
        ))}
      </div>
      {limit && photos.length > limit && (
        <div className="mt-6 text-center">
          <button
            onClick={() => setAll((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border-2 border-maroon-900/15 bg-white px-6 py-3 text-sm font-bold text-maroon-900 transition hover:border-maroon-900 hover:bg-maroon-900 hover:text-white"
          >
            <Images className="h-4 w-4" />
            {all ? "Show fewer photos" : `Show all ${photos.length} photos`}
          </button>
        </div>
      )}
      <Lightbox photos={photos} index={open} title={title} onChange={setOpen} onClose={() => setOpen(null)} />
    </>
  );
}
