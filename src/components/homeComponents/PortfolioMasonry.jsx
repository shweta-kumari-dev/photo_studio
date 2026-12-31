// src/components/PortfolioMasonry.jsx
// ─────────────────────────────────────────────────────────────────────────────
// PORTFOLIO MASONRY — Dark tinted band with CSS columns masonry layout.
//   Header: badge + title left, "View Full Archive" animated arrow-link right.
//   Grid: 1-col mobile → 2-col tablet → 3-col desktop masonry via CSS columns.
//   Images: grayscale → full-color on hover (1000ms transition).
//   Offset classes (md:-mt-24, md:pt-12) create staggered visual rhythm.
// Usage: <PortfolioMasonry />
// ─────────────────────────────────────────────────────────────────────────────

import { portfolioMeta as meta, portfolioImages } from "./data";

export default function PortfolioMasonry() {
  return (
    <section className="bg-surface-container-low py-20 sm:py-32">
      <div className="px-6 sm:px-12 max-w-screen-2xl mx-auto">

        {/* Section header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 sm:mb-20 gap-6 sm:gap-8">
          <div className="max-w-xl">
            <p className="text-primary-fixed tracking-[0.2em] uppercase text-xs sm:text-sm mb-3 sm:mb-4 font-headline">
              {meta.badge}
            </p>
            <h2 className="text-4xl sm:text-5xl font-light text-white tracking-tight leading-tight font-headline">
              {meta.title}
            </h2>
          </div>

          {/* Archive link with animated line */}
          <a
            href="#"
            className="group flex items-center gap-3 sm:gap-4 text-primary-fixed tracking-widest uppercase text-xs sm:text-sm font-headline shrink-0"
          >
            {meta.archiveLabel}
            <span className="h-px w-8 sm:w-12 bg-primary-fixed group-hover:w-16 sm:group-hover:w-20 transition-all duration-500 inline-block" />
          </a>
        </div>

        {/* CSS columns masonry */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-8 space-y-4 sm:space-y-8">
          {portfolioImages.map((img) => (
            <div
              key={img.id}
              className={`relative overflow-hidden group break-inside-avoid ${img.offset}`}
            >
              <img
                src={img.img}
                alt={img.alt}
                className="w-full grayscale hover:grayscale-0 transition-all duration-1000"
                loading="lazy"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
