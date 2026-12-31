// src/StudioPage.jsx
// ─────────────────────────────────────────────────────────────────────────────
// STUDIO PAGE — Composes all sections in order.
//
//  Section map:
//    0. ProgressBar        — fixed scroll progress indicator (top 1px bar)
//    1. StudioHero         — full-viewport dark hero with image + CTAs
//    2. ServicesSection    — 12-col bento grid of 4 service cards
//    3. PortfolioMasonry   — CSS columns masonry with grayscale hover
//    4. TestimonialSection — centered editorial single quote
//
//  Navbar & Footer excluded — plug in your own.
//  Dark mode: the entire page uses dark tokens. Add class="dark" to <html>
//  or wrap this component in a div with className="dark".
// ─────────────────────────────────────────────────────────────────────────────

import PortfolioMasonry from "../components/homeComponents/PortfolioMasonry";
import ProgressBar from "../components/homeComponents/ProgressBar";
import ServicesSection from "../components/homeComponents/ServicesSection";
import StudioHero from "../components/homeComponents/StudioHero";
import TestimonialSection from "../components/homeComponents/TestimonialSection";


export default function Home() {
  return (
    // "dark" class enables dark-mode Tailwind tokens across the page
    <div className="dark bg-surface text-on-surface font-body overflow-x-hidden">
      <ProgressBar />
      <main>
        <StudioHero />
        <ServicesSection />
        <PortfolioMasonry />
        <TestimonialSection />
      </main>
    </div>
  );
}
