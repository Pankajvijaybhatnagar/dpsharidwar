"use client";

import { useCallback, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "@/lib/photos";

/** Full-screen photo viewer. Arrow keys / swipe-buttons to navigate, Esc to close. */
export default function Lightbox({
  photos,
  index,
  title,
  onChange,
  onClose,
}: {
  photos: Photo[];
  index: number | null;
  title?: string;
  onChange: (i: number) => void;
  onClose: () => void;
}) {
  const open = index !== null;
  const go = useCallback(
    (d: number) => index !== null && onChange((index + d + photos.length) % photos.length),
    [index, photos.length, onChange],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go, onClose]);

  const ph = index !== null ? photos[index] : null;

  return (
    <AnimatePresence>
      {ph && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title ?? "Photo viewer"}
          className="fixed inset-0 z-[100] flex flex-col bg-maroon-950/95 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-4 text-white sm:px-8" onClick={(e) => e.stopPropagation()}>
            <div className="min-w-0">
              {title && <div className="truncate font-display text-lg font-bold">{title}</div>}
              <div className="text-sm text-white/60">
                {index! + 1} / {photos.length}
              </div>
            </div>
            <button onClick={onClose} aria-label="Close" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-white hover:text-maroon-900">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex-1">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={ph.src}
                className="absolute inset-0 px-2 sm:px-20"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
              >
                <Image src={ph.src} alt={ph.alt} fill sizes="100vw" className="object-contain" onClick={(e) => e.stopPropagation()} />
              </motion.div>
            </AnimatePresence>
            {photos.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); go(-1); }}
                  aria-label="Previous photo"
                  className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-maroon-900 sm:left-6"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); go(1); }}
                  aria-label="Next photo"
                  className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-maroon-900 sm:right-6"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </div>

          {photos.length > 1 && (
            <div className="flex gap-2 overflow-x-auto px-4 py-4 sm:justify-center" onClick={(e) => e.stopPropagation()}>
              {photos.map((p, i) => (
                <button
                  key={p.src}
                  onClick={() => onChange(i)}
                  aria-label={`Show photo ${i + 1}`}
                  className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg transition ${i === index ? "ring-2 ring-gold-400" : "opacity-50 hover:opacity-100"}`}
                >
                  <Image src={p.src} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
