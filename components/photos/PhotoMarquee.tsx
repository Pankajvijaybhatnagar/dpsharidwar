import Image from "next/image";
import type { Photo } from "@/lib/photos";

/** Endless, auto-scrolling strip of photos. Pauses on hover. */
export default function PhotoMarquee({ photos, reverse = false }: { photos: Photo[]; reverse?: boolean }) {
  const loop = [...photos, ...photos];
  return (
    <div className="group overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
      <div className={`flex w-max gap-4 group-hover:[animation-play-state:paused] ${reverse ? "animate-marquee-slow-rev" : "animate-marquee-slow"}`}>
        {loop.map((p, i) => (
          <div
            key={i}
            className="relative h-44 shrink-0 overflow-hidden rounded-2xl ring-1 ring-black/5 sm:h-56"
            style={{ aspectRatio: `${Math.min(Math.max(p.w / p.h, 0.75), 1.6)}` }}
            aria-hidden={i >= photos.length}
          >
            <Image src={p.src} alt={i < photos.length ? p.alt : ""} fill sizes="320px" className="object-cover transition duration-700 hover:scale-110" />
          </div>
        ))}
      </div>
    </div>
  );
}
