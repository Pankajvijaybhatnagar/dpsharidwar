import Reveal from "./Reveal";
import { Lotus } from "./Sacred";
import { pta } from "@/lib/content";

/** PTA members: parents (with their ward's class) and teachers. Shared with the Parent Zone. */
export default function PtaCommittee() {
  return (
    <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-[1.4fr_1fr]">
      <Reveal>
        <div className="h-full border border-sandal-200 bg-white">
          <div className="bg-maroon-700 px-6 py-4 font-cinzel text-sm font-bold uppercase tracking-[0.2em] text-white">Parent Members</div>
          <ul className="divide-y divide-sandal-200">
            {pta.parents.map((p) => (
              <li key={p.name} className="flex items-center justify-between gap-4 px-6 py-4">
                <span className="font-display text-xl font-semibold text-maroon-800">{p.name}</span>
                <span className="shrink-0 border border-gold-400/60 bg-gold-200/40 px-3 py-1 text-xs font-semibold text-maroon-900">{p.ward}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="h-full border border-sandal-200 bg-white">
          <div className="bg-saffron-600 px-6 py-4 font-cinzel text-sm font-bold uppercase tracking-[0.2em] text-white">Teacher Members</div>
          <ul className="divide-y divide-sandal-200">
            {pta.teachers.map((t) => (
              <li key={t} className="flex items-center gap-3 px-6 py-4">
                <Lotus className="h-3 w-5 text-saffron-500" />
                <span className="font-display text-xl font-semibold text-maroon-800">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  );
}
