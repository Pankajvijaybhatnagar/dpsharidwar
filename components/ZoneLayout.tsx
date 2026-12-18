import type { ReactNode } from "react";

export function ZoneLayout({ sections, children }: { sections: { id: string; label: string }[]; children: ReactNode }) {
  return (
    <div className="container-x grid gap-12 py-20 lg:grid-cols-[240px_1fr] lg:py-24">
      <aside className="hidden lg:block">
        <nav className="sticky top-20 rounded-lg border border-sandal-200 bg-white p-3" aria-label="On this page">
          <div className="px-3 pb-2 pt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-muted">On this page</div>
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-maroon-800 transition hover:bg-sandal-100 hover:text-saffron-600">
              {s.label}
            </a>
          ))}
        </nav>
      </aside>
      <div className="min-w-0 space-y-20">{children}</div>
    </div>
  );
}

export function ZoneSection({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <span className="text-xs font-bold uppercase tracking-[0.22em] text-saffron-600">{eyebrow}</span>
      <h2 className="mt-2 font-display text-3xl font-bold text-maroon-900 sm:text-4xl">{title}</h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}
