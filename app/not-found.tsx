import Emblem from "@/components/Emblem";
import { Diya, Divider, Mandala } from "@/components/Sacred";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[70vh] place-items-center overflow-hidden bg-maroon-900 px-4 py-24 text-center text-white">
      <div className="absolute inset-0 bg-jali-dark" />
      <Mandala className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 text-gold-400/10" />
      <div className="relative">
        <span className="mx-auto grid h-28 w-28 place-items-center rounded-full bg-white ring-4 ring-gold-400">
          <Emblem className="h-24 w-24" />
        </span>
        <h1 className="mt-8 font-display text-7xl font-bold text-gold-300">404</h1>
        <Divider className="mx-auto mt-3 w-48 text-gold-400" />
        <p className="mt-4 font-display text-2xl italic text-white/80">This path does not lead anywhere.</p>
        <p className="mt-1 text-white/60">Let the lamp guide you back home.</p>
        <Diya className="mx-auto mt-6 h-14 w-12" />
        <div className="mt-6 flex justify-center"><Button href="/" variant="sun">Back to Home</Button></div>
      </div>
    </section>
  );
}
