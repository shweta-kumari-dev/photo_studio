// src/StudioAboutPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// STUDIO ABOUT PAGE — Composes all sections in order.
//
//  Section map:
//    1. AboutHero          — 12-col editorial grid: headline + portrait
//    2. PhilosophySection  — tonal dark band: image + text + stats
//    3. TeamSection        — staggered 2-col team cards with hover bio
//    4. StudioCTA          — centered split italic headline + two buttons
//
//  Navbar & Footer excluded — plug in your own.
//  Dark mode: uses dark color tokens. The wrapping div has class="dark".
// ─────────────────────────────────────────────────────────────────────────────

import AboutHero from "../components/aboutComponents/AboutHero";
import PhilosophySection from "../components/aboutComponents/PhilosophySection";
import StudioCTA from "../components/aboutComponents/StudioCTA";
import TeamSection from "../components/aboutComponents/TeamSection";


export default function About() {
  return (
    <div className="dark bg-surface text-on-surface font-body overflow-x-hidden min-h-screen">
      <main className="pt-24 sm:pt-32">
        <AboutHero />
        <PhilosophySection />
        <TeamSection />
        <StudioCTA />
      </main>
    </div>
  );
}
