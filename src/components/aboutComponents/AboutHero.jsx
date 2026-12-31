// src/components/AboutHero.jsx
// ─────────────────────────────────────────────────────────────────────────────
// ABOUT HERO — 12-col editorial grid.
//   Left (7 cols): establishment badge, large italic Noto Serif headline,
//     description paragraph, horizontal rule accent.
//   Right (5 cols): portrait image — grayscale → color on hover, scale effect.
//   Mobile: single column, image below text, no top padding offset.
// Usage: <AboutHero />
// ─────────────────────────────────────────────────────────────────────────────

import { aboutHero as d } from "./data";

export default function AboutHero() {
  return (
    <section className="px-6 sm:px-12 mb-24 sm:mb-40 w-full max-w-screen-2xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-6">

        {/* ── Left: Text (7/12 cols) ── */}
        <div className="md:col-span-7 pt-8 sm:pt-20">
          {/* Badge */}
          <span className="text-on-surface-variant tracking-[0.2em] uppercase text-xs sm:text-sm mb-6 sm:mb-8 block font-headline">
            {d.badge}
          </span>

          {/* Headline */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-light text-primary leading-[1.1] -ml-0.5 mb-8 sm:mb-12 tracking-tighter font-headline">
            {d.titleLine1}
            <br />
            <span className="italic text-primary-fixed-dim">{d.titleItalic}</span>{" "}
            {d.titleLine2}
          </h1>

          {/* Description + rule */}
          <div className="max-w-xl">
            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed mb-6 sm:mb-8">
              {d.description}
            </p>
            <div className="h-px w-24 sm:w-32 bg-primary-fixed" />
          </div>
        </div>

        {/* ── Right: Portrait (5/12 cols) ── */}
        <div className="md:col-span-5 relative mt-8 md:mt-0">
          <div className="aspect-[4/5] bg-surface-container-low overflow-hidden rounded-sm relative group">
            <img
              src={d.img}
              alt={d.imageAlt}
              className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
            />
            {/* Bottom gradient fade */}
            <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-40 pointer-events-none" />
          </div>
        </div>

      </div>
    </section>
  );
}
