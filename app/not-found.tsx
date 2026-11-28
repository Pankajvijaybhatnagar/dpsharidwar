import Emblem from "@/components/Emblem";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden bg-navy-900 px-4 pt-24 text-center text-white">
      <div className="absolute inset-0 bg-grain" />
      <div className="relative">
        <Emblem className="mx-auto h-28 w-28 animate-float" uid="nf" />
        <h1 className="mt-8 font-display text-6xl font-bold">404</h1>
        <p className="mt-3 text-lg text-white/70">This page seems to have wandered off campus.</p>
        <div className="mt-8 flex justify-center"><Button href="/">Back to Home</Button></div>
      </div>
    </section>
  );
}
