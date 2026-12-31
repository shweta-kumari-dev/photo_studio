// src/components/ProgressBar.jsx
// ─────────────────────────────────────────────────────────────────────────────
// PROGRESS BAR — Fixed 1px top bar that tracks scroll position.
//   Reads window.scrollY / (document height - viewport height) → 0..1.
//   Updates on scroll via useEffect listener.
// Usage: <ProgressBar />  (place at root level, outside sections)
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect } from "react";

export default function ProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-[1px] bg-primary-fixed/20 z-[60]">
      <div
        className="h-full bg-primary-fixed transition-all duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
