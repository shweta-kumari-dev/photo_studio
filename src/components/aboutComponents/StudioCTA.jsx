// src/components/StudioCTA.jsx
// ─────────────────────────────────────────────────────────────────────────────
// STUDIO CTA — Centered full-width call-to-action with top border accent.
//   Large italic headline split across two lines.
//   Two buttons: primary (warm cream) and outline.
//   Mobile: headline scales down, buttons stack on very small screens.
// Usage: <StudioCTA />
// ─────────────────────────────────────────────────────────────────────────────

import { studioCTA as d } from "./data";

export default function StudioCTA() {
  return (
    <section className="px-6 sm:px-12 mb-24 sm:mb-40 w-full max-w-screen-2xl mx-auto text-center py-20 sm:py-40 border-t border-outline-variant/20">
      {/* Headline */}
      <h2 className="text-3xl sm:text-4xl md:text-6xl text-primary font-light mb-8 sm:mb-12 max-w-4xl mx-auto leading-tight font-headline">
        {d.titleLine1}
        <br />
        <span className="italic text-primary-fixed-dim">{d.titleItalic}</span>
      </h2>

      {/* CTA buttons */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8">
        <button className="w-full sm:w-auto bg-primary-fixed text-on-primary-fixed px-10 sm:px-12 py-4 rounded-sm text-xs sm:text-sm tracking-widest uppercase hover:bg-white transition-all duration-300 active:scale-95 font-headline">
          {d.cta1}
        </button>
        <button className="w-full sm:w-auto border border-outline px-10 sm:px-12 py-4 rounded-sm text-xs sm:text-sm tracking-widest uppercase text-primary hover:bg-surface-variant transition-all duration-300 active:scale-95 font-headline">
          {d.cta2}
        </button>
      </div>
    </section>
  );
}
