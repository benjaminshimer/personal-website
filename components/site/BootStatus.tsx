"use client";

import { useEffect, useState } from "react";

type BootPhase = "hidden" | "initializing" | "online" | "fading";
const BOOT_KEY = "portfolioBootSeen";

export default function BootStatus() {
  const [phase, setPhase] = useState<BootPhase>("hidden");

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || sessionStorage.getItem(BOOT_KEY)) return;

    sessionStorage.setItem(BOOT_KEY, "1");
    const startTimer = window.setTimeout(() => setPhase("initializing"), 0);
    const onlineTimer = window.setTimeout(() => setPhase("online"), 390);
    const fadeTimer = window.setTimeout(() => setPhase("fading"), 560);
    const hideTimer = window.setTimeout(() => setPhase("hidden"), 760);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(onlineTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (phase === "hidden") return null;

  return (
    <div className={`pointer-events-none absolute left-1/2 top-[43%] z-20 -translate-x-1/2 text-center font-mono text-[11px] uppercase tracking-[0.17em] text-white/45 transition-opacity duration-200 ${phase === "fading" ? "opacity-0" : "opacity-100"}`} aria-hidden="true">
      <span className="inline-flex items-center gap-2 whitespace-nowrap"><span className="h-1.5 w-1.5 rounded-full bg-white/40" />{phase === "initializing" ? "INITIALIZING // PORTFOLIO" : "SYSTEMS // ONLINE"}</span>
    </div>
  );
}
