// src/components/TeamSection.jsx
// ─────────────────────────────────────────────────────────────────────────────
// TEAM SECTION — "Curators of Light" with 2-col staggered card grid.
//   Each card: grayscale portrait (hover: scale + reveal bio text),
//   name, italic role, arrow-outward icon.
//   Second card is offset down (md:mt-24) for visual stagger — desktop only.
//   Mobile: single column, no offset, hover reveals bio.
// Usage: <TeamSection />
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";
import { teamMeta, teamMembers } from "./data";

function TeamCard({ name, role, bio, img, imageAlt, offset }) {
  const [bioOpen, setBioOpen] = useState(false);

  return (
    <div
      className={`group relative bg-surface-container p-6 sm:p-8 rounded-sm hover:bg-surface-bright transition-colors duration-500 cursor-pointer ${
        offset ? "md:mt-24" : ""
      }`}
      onClick={() => setBioOpen((v) => !v)}
    >
      {/* Portrait */}
      <div className="aspect-[3/4] overflow-hidden mb-6 sm:mb-8 rounded-sm">
        <img
          src={img}
          alt={imageAlt}
          className="w-full h-full object-cover grayscale group-hover:scale-105 transition-all duration-1000"
          loading="lazy"
        />
      </div>

      {/* Name + role + icon row */}
      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-2xl sm:text-3xl text-primary font-light mb-1 sm:mb-2 font-headline">
            {name}
          </h3>
          <p className="text-primary-fixed-dim italic mb-3 sm:mb-4 text-sm sm:text-base">
            {role}
          </p>
        </div>
        <span
          className="material-symbols-outlined text-primary-fixed mb-3 sm:mb-4 text-2xl sm:text-3xl shrink-0"
          style={{ fontVariationSettings: "'FILL' 0, 'wght' 300, 'GRAD' 0, 'opsz' 24" }}
        >
          arrow_outward
        </span>
      </div>

      {/* Bio — visible on hover (desktop) OR tap (mobile via state) */}
      <p
        className={`text-on-surface-variant leading-relaxed text-sm transition-all duration-500 ${
          bioOpen
            ? "opacity-100 max-h-40"
            : "opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-40"
        } overflow-hidden`}
      >
        {bio}
      </p>
    </div>
  );
}

export default function TeamSection() {
  return (
    <section className="px-6 sm:px-12 mb-24 sm:mb-40 w-full max-w-screen-2xl mx-auto">
      {/* Section header */}
      <div className="flex flex-col items-center mb-16 sm:mb-24">
        <span className="text-on-surface-variant tracking-[0.2em] uppercase text-xs mb-3 sm:mb-4 font-headline">
          {teamMeta.badge}
        </span>
        <h2 className="text-4xl sm:text-5xl text-primary font-light text-center font-headline">
          {teamMeta.title}
        </h2>
      </div>

      {/* 2-col grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12">
        {teamMembers.map((member) => (
          <TeamCard key={member.id} {...member} />
        ))}
      </div>
    </section>
  );
}
