// src/components/TestimonialSection.jsx
// ─────────────────────────────────────────────────────────────────────────────
// TESTIMONIAL — Centered editorial single-quote section.
//   Large Material Symbol quote icon → italic Noto Serif quote text →
//   centered author attribution with flanking horizontal rules.
//   Responsive: quote text scales 2xl → 4xl, padding adjusts.
// Usage: <TestimonialSection />
// ─────────────────────────────────────────────────────────────────────────────

import { testimonial as t } from "./data";

export default function TestimonialSection() {
  return (
    <section className="py-20 sm:py-32 px-6 sm:px-12 max-w-screen-2xl mx-auto text-center">
      {/* Large quote icon */}
      <span
        className="material-symbols-outlined text-primary-fixed text-4xl sm:text-5xl mb-8 sm:mb-12 block"
        style={{ fontVariationSettings: "'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24" }}
      >
        format_quote
      </span>

      {/* Quote text */}
      <div className="max-w-3xl mx-auto">
        <p className="text-2xl sm:text-3xl md:text-4xl font-light italic text-on-surface leading-relaxed mb-8 sm:mb-12 font-headline">
          "{t.quote}"
        </p>

        {/* Author attribution */}
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          <div className="h-px w-6 sm:w-8 bg-outline-variant" />
          <p className="text-primary-fixed tracking-[0.2em] sm:tracking-[0.3em] uppercase text-xs font-headline">
            {t.author}
          </p>
          <div className="h-px w-6 sm:w-8 bg-outline-variant" />
        </div>
      </div>
    </section>
  );
}
