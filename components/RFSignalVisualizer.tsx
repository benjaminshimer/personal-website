"use client";

import { useMemo, useState } from "react";
import {
  clamp,
  derivedRFFromPri,
  derivedRFFromPrf,
  formatDutyCycle,
  formatFrequencyHz,
  formatPrf,
  formatPulseWidthUs,
  type RFInputState,
} from "@/lib/projectMath";

const DEFAULT_RF: RFInputState = {
  carrierFrequencyHz: 9.4e9,
  pulseWidthUs: 1.2,
  prfHz: 2500,
  priUs: 400,
  dutyCyclePercent: (1.2 / 400) * 100,
};

function ControlField({
  label,
  value,
  unit,
  min,
  max,
  step,
  onChange,
  help,
}: {
  label: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  help: string;
}) {
  return (
    <label className="block">
      <div className="mb-2 flex items-center justify-between gap-3 text-sm">
        <span className="font-medium text-slate-800">{label}</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">{unit}</span>
      </div>
      <input
        type="number"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full rounded-xl border border-white/15 bg-black/20 px-3 py-2.5 text-base text-white outline-none transition focus:border-white/50"
      />
      <p className="mt-2 text-xs leading-relaxed text-slate-600">{help}</p>
    </label>
  );
}

export default function RFSignalVisualizer() {
  const [carrierFrequencyHz, setCarrierFrequencyHz] = useState(DEFAULT_RF.carrierFrequencyHz);
  const [pulseWidthUs, setPulseWidthUs] = useState(DEFAULT_RF.pulseWidthUs);
  const [prfHz, setPrfHz] = useState(DEFAULT_RF.prfHz);
  const [priUs, setPriUs] = useState(DEFAULT_RF.priUs);

  const dutyCyclePercent = useMemo(() => {
    const derived = (pulseWidthUs / priUs) * 100;
    return clamp(Number.isFinite(derived) ? derived : 0, 0, 100);
  }, [pulseWidthUs, priUs]);

  const handlePrfChange = (nextPrf: number) => {
    const safePrf = clamp(Number.isFinite(nextPrf) ? nextPrf : 1, 1, 100_000);
    const { priUs: nextPriUs } = derivedRFFromPrf(safePrf, pulseWidthUs);
    setPrfHz(safePrf);
    setPriUs(nextPriUs);
  };

  const handlePriChange = (nextPriUsValue: number) => {
    const safePriUs = clamp(Number.isFinite(nextPriUsValue) ? nextPriUsValue : 1, 0.1, 20_000);
    const { prfHz: nextPrfHz } = derivedRFFromPri(safePriUs, pulseWidthUs);
    setPriUs(safePriUs);
    setPrfHz(nextPrfHz);
  };

  const handlePulseWidthChange = (nextPulseWidth: number) => {
    const safePulseWidth = clamp(Number.isFinite(nextPulseWidth) ? nextPulseWidth : 0.1, 0.1, priUs);
    setPulseWidthUs(safePulseWidth);
  };

  const pulseCount = 5;
  const chartWidth = 100;
  const chartHeight = 50;
  const pulseSpacing = (chartWidth - 20) / Math.max(pulseCount, 1);

  return (
    <div className="mx-auto max-w-6xl pb-16">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-5 shadow-[0_18px_46px_rgba(15,23,42,0.04)] sm:p-7">
          <div className="mb-6 flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">Controls</p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900">Synthetic pulse train</h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setCarrierFrequencyHz(DEFAULT_RF.carrierFrequencyHz);
                setPulseWidthUs(DEFAULT_RF.pulseWidthUs);
                setPrfHz(DEFAULT_RF.prfHz);
                setPriUs(DEFAULT_RF.priUs);
              }}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-white/65 transition-colors hover:border-white/35 hover:text-white"
            >
              Reset values
            </button>
          </div>

          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <ControlField
                label="Carrier Frequency"
                value={carrierFrequencyHz / 1_000_000}
                unit="MHz"
                min={1}
                max={2000}
                step={0.1}
                help="The underlying oscillation frequency of the transmitted signal."
                onChange={(value) => setCarrierFrequencyHz(value * 1_000_000)}
              />
              <ControlField
                label="Pulse Width"
                value={pulseWidthUs}
                unit="µs"
                min={0.1}
                max={100}
                step={0.1}
                help="How long each pulse remains active."
                onChange={handlePulseWidthChange}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <ControlField
                label="PRF"
                value={prfHz}
                unit="Hz"
                min={10}
                max={100000}
                step={10}
                help="How frequently pulses repeat."
                onChange={handlePrfChange}
              />
              <ControlField
                label="PRI"
                value={priUs}
                unit="µs"
                min={10}
                max={100000}
                step={1}
                help="The time between successive pulses."
                onChange={handlePriChange}
              />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="font-medium text-slate-800">Duty Cycle</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">{formatDutyCycle(dutyCyclePercent)}</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                The percentage of time the transmitter is active.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-5 shadow-[0_18px_46px_rgba(15,23,42,0.04)] sm:p-7">
          <div className="border-b border-slate-200 pb-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">Visualization</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900">Pulse train</h3>
          </div>

          <div className="mt-6 space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">Carrier</p>
                <p className="mt-3 text-xl font-semibold text-slate-900">{formatFrequencyHz(carrierFrequencyHz)}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">Pulse width</p>
                <p className="mt-3 text-xl font-semibold text-slate-900">{formatPulseWidthUs(pulseWidthUs)}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">PRF</p>
                <p className="mt-3 text-xl font-semibold text-slate-900">{formatPrf(prfHz)}</p>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="h-52 w-full" role="img" aria-label="Synthetic pulse train visualization">
                <line x1="5" y1="36" x2="95" y2="36" stroke="#cbd5e1" strokeWidth="0.5" />
                <line x1="5" y1="10" x2="5" y2="60" stroke="#dbe2ec" strokeWidth="0.5" />
                <path
                  d={Array.from({ length: 36 }, (_, index) => {
                    const x = 5 + index * 2.4;
                    const y = 36 + Math.sin(index * 0.9) * 8;
                    return `${index === 0 ? "M" : "L"}${x} ${y}`;
                  }).join(" ")}
                  fill="none"
                  stroke="#f5f5f5"
                  strokeWidth="0.6"
                  opacity="0.7"
                />
                {Array.from({ length: pulseCount }, (_, index) => {
                  const xStart = 12 + index * pulseSpacing;
                  const width = Math.max((pulseWidthUs / priUs) * pulseSpacing * 0.9, 6);
                  return (
                    <g key={`${xStart}-${index}`}>
                      <rect x={xStart} y="16" width={width} height="40" fill="#ffffff" opacity="0.16" rx="1" />
                      <line x1={xStart + width} x2={xStart + width} y1="16" y2="56" stroke="#ffffff" strokeWidth="0.5" opacity="0.5" />
                    </g>
                  );
                })}
              </svg>
              <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-slate-500">
                <span>Pulse width</span>
                <span>{formatPulseWidthUs(pulseWidthUs)}</span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-600">
              The repeated pulse train shows how pulse width and repetition interval shape the fraction of time the transmitter is active, which directly changes the duty cycle.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
