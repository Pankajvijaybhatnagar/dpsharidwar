import type { Metadata } from "next";
import { Play } from "lucide-react";
import Reveal from "@/components/Reveal";
import AlbumGallery from "@/components/photos/AlbumGallery";
import { CtaBand, PageHero, SectionHeading } from "@/components/ui";
import { videos } from "@/lib/content";
import { albums, allPhotos, photo } from "@/lib/photos";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of the campus, labs, classrooms, celebrations, national days and activities at Haridwar DPS, Pherupur.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Photo & Video Gallery"
        title="Moments that make memories"
        text={`${allPhotos.length} photos across ${albums.length} albums: our campus, classrooms, festivals, national days and activities.`}
        crumbs={[{ label: "Gallery" }]}
        image={photo(54)}
      />
      <section className="container-x py-20 lg:py-24">
        <SectionHeading eyebrow="Albums" title={<>Browse by <span className="italic text-saffron-500">occasion</span></>} text="Tap an album to jump to it, or filter by category. Click any photo to view it full screen." />
        <div className="mt-12">
          <AlbumGallery albums={albums} />
        </div>
      </section>

      <section className="bg-maroon-950 py-20 text-white lg:py-28">
        <div className="container-x">
          <SectionHeading light eyebrow="Video Gallery" title="Watch our campus stories" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {videos.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <a
                  href="https://dpspherupur.com/video.php"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block overflow-hidden rounded-lg bg-white/5 ring-1 ring-white/10 transition hover:ring-gold-400/60"
                >
                  <div className="relative grid aspect-video place-items-center bg-gradient-to-br from-maroon-700 to-maroon-900">
                    <div className="absolute inset-0 bg-grain" />
                    <span className="relative grid h-16 w-16 place-items-center rounded-full bg-saffron-500 shadow-[0_0_0_10px_rgba(239,138,44,0.2)] transition group-hover:scale-110 group-hover:shadow-[0_0_0_16px_rgba(239,138,44,0.15)]">
                      <Play className="ml-1 h-7 w-7 fill-white text-white" />
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-bold">{v.title}</h3>
                    <p className="mt-1 text-sm text-white/60">{v.text}</p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
