// src/components/ServicesSection.jsx
// ─────────────────────────────────────────────────────────────────────────────
// SERVICES — Bento-style 12-col grid of 4 service cards.
//   Each card: full-bleed image (opacity 50%), gradient overlay bottom,
//   zoom-on-hover, tag + title overlay at bottom-left.
//   Mobile: single-column stack (bento spans ignored, fixed aspect ratios).
//   Desktop: 12-col grid with col-span-8 / col-span-4 alternating.
// Usage: <ServicesSection />
// ─────────────────────────────────────────────────────────────────────────────

import { services } from "./data";

function ServiceCard({ tag, title, colSpan, aspect, img, imageAlt }) {
  return (
    <div
      className={`${colSpan} group relative overflow-hidden bg-surface-container ${aspect} rounded-sm`}
    >
      {/* Image */}
      <img
        src={img}
        alt={imageAlt}
        className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
        loading="lazy"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-80" />

      {/* Text overlay */}
      <div className="absolute bottom-8 sm:bottom-12 left-8 sm:left-12">
        <span className="text-primary-fixed-dim text-xs tracking-widest uppercase mb-2 block font-headline">
          {tag}
        </span>
        <h3 className="text-2xl sm:text-3xl text-white font-light font-headline">{title}</h3>
      </div>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section className="py-20 sm:py-32 px-6 sm:px-12 max-w-screen-2xl mx-auto">
      {/* Section header */}
      <div className="md:col-span-12 mb-12 sm:mb-16">
        <h2 className="text-3xl sm:text-4xl font-light text-primary tracking-tight mb-4 font-headline">
          Curated Services
        </h2>
        <div className="h-px w-16 sm:w-24 bg-primary-fixed" />
      </div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
        {services.map((svc) => (
          <ServiceCard key={svc.id} {...svc} />
        ))}
      </div>
    </section>
  );
}
