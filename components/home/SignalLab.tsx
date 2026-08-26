"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { clamp, formatEngineering } from "@/lib/project-math";

const DEFAULT_PULSE_WIDTH = 100;
const DEFAULT_PRI = 1000;

export default function SignalLab() {
  const [pulseWidthUs, setPulseWidthUs] = useState(DEFAULT_PULSE_WIDTH);
  const [priUs, setPriUs] = useState(DEFAULT_PRI);
  const dutyCycle = useMemo(() => clamp((pulseWidthUs / Math.max(priUs, 1)) * 100, 0, 100), [pulseWidthUs, priUs]);
  const pulseCount = 4;
  const pulseGap = 180 / pulseCount;
  const pulseWidth = clamp((pulseWidthUs / Math.max(priUs, 1)) * pulseGap * 0.8, 8, pulseGap * 0.8);

  return (
    <section id="signal-lab" aria-labelledby="signal-lab-title" className="mx-auto w-full max-w-[1100px] px-6 py-12 md:px-[120px] md:py-16">
      <div className="rounded-[24px] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-xl md:p-7">
        <div className="flex flex-col gap-3 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="font-mono text-[10px] tracking-[0.16em] text-white/35">SIGNAL LAB //</div>
            <h2 id="signal-lab-title" className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-white/90 md:text-3xl">Pulse relationships</h2>
          </div>
          <div className="font-mono text-[9px] tracking-[0.12em] text-white/25">TIME DOMAIN // TRACE</div>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_220px] lg:items-center">
          <div className="min-w-0 rounded-[18px] border border-white/10 bg-black/20 p-3 sm:p-4">
            <svg viewBox="0 0 250 100" className="h-auto w-full" role="img" aria-label="Interactive pulse train showing pulse width and pulse repetition interval">
              <line x1="10" y1="72" x2="240" y2="72" stroke="rgba(255,255,255,.16)" />
              {Array.from({ length: 5 }, (_, index) => <line key={index} x1={10 + index * 57.5} y1="12" x2={10 + index * 57.5} y2="84" stroke="rgba(255,255,255,.06)" />)}
              {Array.from({ length: pulseCount }, (_, index) => <path key={index} d={`M${10 + index * pulseGap} 72 H${10 + index * pulseGap + 8} V25 H${10 + index * pulseGap + 8 + pulseWidth} V72 H${10 + index * pulseGap + pulseGap}`} fill="none" stroke="rgba(255,255,255,.88)" strokeWidth="2" className="signal-lab-pulse" />)}
              <text x="12" y="94" fontFamily="monospace" fontSize="8" fill="rgba(255,255,255,.30)">TIME</text>
              <text x="238" y="18" textAnchor="end" fontFamily="monospace" fontSize="8" fill="rgba(255,255,255,.30)">AMPLITUDE</text>
            </svg>
          </div>
          <div className="space-y-4">
            <label className="block"><span className="mb-2 flex justify-between font-mono text-[10px] tracking-[0.12em] text-white/45"><span>PULSE WIDTH</span><span>{formatEngineering(pulseWidthUs, "µs")}</span></span><input aria-label="Pulse width" type="range" min="10" max="400" step="10" value={pulseWidthUs} onChange={(event) => setPulseWidthUs(Number(event.target.value))} className="instrument-range" /></label>
            <label className="block"><span className="mb-2 flex justify-between font-mono text-[10px] tracking-[0.12em] text-white/45"><span>PRI</span><span>{formatEngineering(priUs, "µs")}</span></span><input aria-label="Pulse repetition interval" type="range" min="200" max="2000" step="50" value={priUs} onChange={(event) => setPriUs(Number(event.target.value))} className="instrument-range" /></label>
            <div className="border-t border-white/10 pt-3"><div className="font-mono text-[10px] tracking-[0.12em] text-white/35">DUTY CYCLE</div><div className="mt-1 text-xl font-semibold text-white/85">{dutyCycle.toFixed(1)}%</div></div>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between"><p className="text-[12px] leading-relaxed text-white/40">Shorter PRI packs pulses closer together. Wider pulses increase the transmitter’s active time.</p><Link href="/projects/rf-signal-visualizer" className="shrink-0 font-mono text-[11px] tracking-[0.08em] text-white/65 transition-colors hover:text-white">Explore the full RF Signal Visualizer →</Link></div>
      </div>
    </section>
  );
}