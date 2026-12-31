// src/components/StudioHero.jsx
// ─────────────────────────────────────────────────────────────────────────────
// STUDIO HERO — Full-viewport dark hero with:
//   • Full-bleed moody image at 60% opacity with radial glow overlay
//   • Centered badge, large Noto Serif light headline, two CTA buttons
//   • Vertical "Est." watermark on bottom-left (desktop only)
//   • Responsive: headline 5xl → 8xl, buttons stack on mobile
// Usage: <StudioHero />
// ─────────────────────────────────────────────────────────────────────────────

import { studioHero as d } from "./data";

export default function StudioHero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background image + radial glow overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={d.img}
          alt={d.imageAlt}
          className="w-full h-full object-cover opacity-60"
        />
        {/* Nocturnal glow: dark vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at center, rgba(240,224,200,0.05) 0%, rgba(20,19,18,1) 100%)",
          }}
        />
      </div>

      {/* Centered content */}
      <div className="relative z-10 text-center px-6 max-w-4xl w-full">
        {/* Badge */}
        <p className="text-primary-fixed tracking-[0.3em] uppercase text-xs sm:text-sm mb-5 sm:mb-6 opacity-80 font-headline">
          {d.badge}
        </p>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-8xl font-light text-primary tracking-tighter mb-8 leading-none font-headline">
          {d.headline}
        </h1>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mt-10 sm:mt-12">
          <button className="w-full sm:w-auto bg-primary-fixed text-on-primary-fixed px-8 sm:px-10 py-4 rounded-sm tracking-widest uppercase text-sm font-bold transition-all hover:bg-white active:scale-95 font-headline">
            {d.cta1}
          </button>
          <button className="w-full sm:w-auto text-outline border border-outline/20 px-8 sm:px-10 py-4 rounded-sm tracking-widest uppercase text-sm font-bold transition-all hover:bg-surface-variant hover:text-white active:scale-95 font-headline">
            {d.cta2}
          </button>
        </div>
      </div>

      {/* Vertical watermark — desktop only */}
      <div className="absolute bottom-10 sm:bottom-12 left-8 sm:left-12 hidden md:block">
        <p
          className="text-on-surface-variant/40 text-xs tracking-[0.4em] uppercase font-headline"
          style={{ writingMode: "vertical-lr", transform: "rotate(180deg)" }}
        >
          {d.watermark}
        </p>
      </div>
    </section>
  );
}
