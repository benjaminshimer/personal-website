"use client";

import { useEffect, useState } from "react";

type BootPhase = "hidden" | "heading" | "line1" | "line2" | "line3" | "line4" | "line5" | "fading";
const BOOT_KEY = "portfolioBootSeen";

const statusLines = [
  "INTERFACE ............ READY",
  "SIGNAL LAB ........... READY",
  "PROJECT MODELS ....... READY",
  "NAVIGATION ........... READY",
  "SYSTEMS .............. ONLINE",
] as const;

export default function BootStatus() {
  const [phase, setPhase] = useState<BootPhase>("hidden");
  const [showSkip, setShowSkip] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || sessionStorage.getItem(BOOT_KEY)) return;

    sessionStorage.setItem(BOOT_KEY, "1");

    const timings = [
      { phase: "heading" as const, delay: 0 },
      { phase: "line1" as const, delay: 250 },
      { phase: "line2" as const, delay: 250 + 140 },
      { phase: "line3" as const, delay: 250 + 280 },
      { phase: "line4" as const, delay: 250 + 420 },
      { phase: "line5" as const, delay: 250 + 560 },
      { phase: "fading" as const, delay: 250 + 620 },
      { phase: "hidden" as const, delay: 250 + 760 },
    ];

    // Set initial skip button visibility
    window.setTimeout(() => setShowSkip(true), 0);

    const timers = timings.map(({ phase: p, delay }) =>
      window.setTimeout(() => {
        setPhase(p);
        if (p === "hidden") setShowSkip(false);
      }, delay)
    );

    return () => {
      window.setTimeout(() => setShowSkip(false), 0);
      timers.forEach(timer => window.clearTimeout(timer));
    };
  }, []);

  const handleSkip = () => {
    setPhase("hidden");
    setShowSkip(false);
  };

  if (phase === "hidden") return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black pointer-events-auto" aria-hidden="true">
      <div className={`text-center transition-opacity duration-200 ${phase === "fading" ? "opacity-0" : "opacity-100"}`}>
        {/* Heading */}
        {(phase === "heading" || phase === "line1" || phase === "line2" || phase === "line3" || phase === "line4" || phase === "line5" || phase === "fading") && (
          <div className="mb-12 font-mono text-[12px] tracking-[0.17em] text-white/45 uppercase">
            BENJAMINSHIMER.COM // SYSTEM START
          </div>
        )}

        {/* Status Lines */}
        <div className="space-y-3">
          {statusLines.map((line, index) => {
            const phases = ["line1", "line2", "line3", "line4", "line5"] as const;
            const shouldShow = phases.slice(0, index + 1).includes(phase as (typeof phases)[number]);
            const isLast = index === 4;

            return (
              <div
                key={line}
                className={`font-mono text-[11px] tracking-[0.12em] transition-opacity duration-200 ${
                  shouldShow ? "opacity-100" : "opacity-0"
                } ${isLast && (phase === "line5" || phase === "fading") ? "text-white/90" : "text-white/45"}`}
              >
                {line}
              </div>
            );
          })}
        </div>
      </div>

      {/* Skip Button */}
      {showSkip && (phase === "heading" || phase === "line1" || phase === "line2" || phase === "line3" || phase === "line4" || phase === "line5" || phase === "fading") && (
        <button
          onClick={handleSkip}
          className="absolute bottom-6 right-6 font-mono text-[9px] tracking-[0.08em] text-white/30 transition-colors hover:text-white/50 focus:outline-none focus:text-white/70"
          aria-label="Skip boot sequence"
        >
          SKIP
        </button>
      )}
    </div>
  );
}
