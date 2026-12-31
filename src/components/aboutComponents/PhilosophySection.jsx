// src/components/PhilosophySection.jsx
// ─────────────────────────────────────────────────────────────────────────────
// PHILOSOPHY — Dark tonal band (surface-container-low background).
//   Two-column layout:
//     Left: studio image (aspect-video).
//     Right: title, description, 2-stat grid.
//   Mobile: stacks vertically — image top, text bottom (reversed on desktop).
// Usage: <PhilosophySection />
// ─────────────────────────────────────────────────────────────────────────────

import { philosophy as d } from "./data";

export default function PhilosophySection() {
  return (
    <section className="bg-surface-container-low py-24 sm:py-40 mb-24 sm:mb-40">
      <div className="px-6 sm:px-12 w-full max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-24 items-center">

          {/* ── Left: Image ── */}
          <div className="order-2 md:order-1">
            <div className="aspect-video bg-surface-container overflow-hidden rounded-sm">
              <img
                src={d.img}
                alt={d.imageAlt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* ── Right: Text + stats ── */}
          <div className="order-1 md:order-2">
            <h2 className="text-3xl sm:text-4xl text-primary font-light mb-6 sm:mb-8 font-headline">
              {d.title}
            </h2>
            <p className="text-on-surface-variant leading-relaxed mb-8 sm:mb-12 max-w-lg text-sm sm:text-base">
              {d.description}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 sm:gap-8">
              {d.stats.map((s) => (
                <div key={s.label}>
                  <h4 className="text-primary-fixed text-2xl sm:text-3xl font-light mb-1 sm:mb-2 font-headline">
                    {s.value}
                  </h4>
                  <p className="text-on-surface-variant tracking-widest uppercase text-xs font-headline">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
