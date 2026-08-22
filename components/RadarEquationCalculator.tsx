"use client";

import { useMemo, useState } from "react";
import {
  clamp,
  formatDbm,
  formatScientific,
  formatWavelength,
  generateRadarChartValues,
  radarReceivedPowerWatts,
  wattsToDbm,
  wavelengthMeters,
  type RadarInputs,
} from "@/lib/projectMath";

const DEFAULT_INPUTS: RadarInputs = {
  transmitPowerW: 5000,
  antennaGainDb: 30,
  frequencyHz: 9.4e9,
  radarCrossSectionM2: 1,
  rangeKm: 25,
  systemLossDb: 4,
};

const inputLabels = {
  transmitPowerW: {
    label: "Transmit Power",
    help: "The power transmitted by the radar.",
  },
  antennaGainDb: {
    label: "Antenna Gain",
    help: "How strongly the antenna concentrates energy in a particular direction.",
  },
  frequencyHz: {
    label: "Frequency",
    help: "The radar operating frequency determines the wavelength.",
  },
  radarCrossSectionM2: {
    label: "Radar Cross Section",
    help: "A simplified measure of how strongly a target reflects radar energy.",
  },
  rangeKm: {
    label: "Range",
    help: "Distance between radar and target.",
  },
  systemLossDb: {
    label: "System Loss",
    help: "Combined losses from propagation, hardware, and processing overhead.",
  },
};

function NumberField({
  label,
  help,
  value,
  type,
  unit,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  help: string;
  value: number;
  type: "number" | "range";
  unit: string;
  min: number;
  max: number;
  step: number;
  onChange: (nextValue: number) => void;
}) {
  return (
    <label className="block">
      <div className="mb-2 flex items-center justify-between gap-3 text-sm">
        <span className="font-medium text-slate-800">{label}</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">{unit}</span>
      </div>
      <div className="flex items-center gap-3">
        <input
          type={type}
          min={min}
          max={max}
          step={step}
          value={value}
          aria-label={label}
          onChange={(event) => onChange(Number(event.target.value))}
          className="w-full rounded-xl border border-white/15 bg-black/20 px-3 py-2.5 text-base text-white outline-none transition focus:border-white/50"
        />
      </div>
      <p className="mt-2 text-xs leading-relaxed text-slate-600">{help}</p>
    </label>
  );
}

export default function RadarEquationCalculator() {
  const [inputs, setInputs] = useState<RadarInputs>(DEFAULT_INPUTS);

  const updateInput = (key: keyof RadarInputs, nextValue: number) => {
    setInputs((current) => ({
      ...current,
      [key]: clamp(Number.isFinite(nextValue) ? nextValue : current[key], 0.000001, 1_000_000_000),
    }));
  };

  const receivedPowerW = useMemo(() => radarReceivedPowerWatts(inputs), [inputs]);
  const receivedPowerDbm = wattsToDbm(receivedPowerW);
  const wavelengthM = useMemo(() => wavelengthMeters(inputs.frequencyHz), [inputs.frequencyHz]);
  const chartValues = useMemo(() => generateRadarChartValues(inputs), [inputs]);

  const powerMin = Math.min(...chartValues.map((point) => point.powerDbm));
  const powerMax = Math.max(...chartValues.map((point) => point.powerDbm));

  const chartPath = chartValues
    .map((point, index) => {
      const x = (index / (chartValues.length - 1)) * 100;
      const y = 100 - ((point.powerDbm - powerMin) / (powerMax - powerMin || 1)) * 80 - 10;
      return `${index === 0 ? "M" : "L"}${x},${y}`;
    })
    .join(" ");

  return (
    <div className="mx-auto max-w-6xl pb-16">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-5 shadow-[0_18px_46px_rgba(15,23,42,0.04)] sm:p-7">
          <div className="mb-6 flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">Controls</p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900">Radar equation</h3>
            </div>
            <button
              type="button"
              onClick={() => setInputs(DEFAULT_INPUTS)}
              className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-white/65 transition-colors hover:border-white/35 hover:text-white"
            >
              Reset values
            </button>
          </div>

          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <NumberField
                label={inputLabels.transmitPowerW.label}
                help={inputLabels.transmitPowerW.help}
                value={inputs.transmitPowerW}
                type="number"
                unit="W"
                min={0.1}
                max={1_000_000}
                step={10}
                onChange={(value) => updateInput("transmitPowerW", value)}
              />
              <NumberField
                label={inputLabels.antennaGainDb.label}
                help={inputLabels.antennaGainDb.help}
                value={inputs.antennaGainDb}
                type="number"
                unit="dB"
                min={0}
                max={60}
                step={1}
                onChange={(value) => updateInput("antennaGainDb", value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <NumberField
                label={inputLabels.frequencyHz.label}
                help={inputLabels.frequencyHz.help}
                value={inputs.frequencyHz / 1_000_000}
                type="number"
                unit="MHz"
                min={0.1}
                max={100000}
                step={0.1}
                onChange={(value) => updateInput("frequencyHz", value * 1_000_000)}
              />
              <NumberField
                label={inputLabels.radarCrossSectionM2.label}
                help={inputLabels.radarCrossSectionM2.help}
                value={inputs.radarCrossSectionM2}
                type="number"
                unit="m²"
                min={0.1}
                max={5000}
                step={0.1}
                onChange={(value) => updateInput("radarCrossSectionM2", value)}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <NumberField
                label={inputLabels.rangeKm.label}
                help={inputLabels.rangeKm.help}
                value={inputs.rangeKm}
                type="number"
                unit="km"
                min={0.1}
                max={5000}
                step={1}
                onChange={(value) => updateInput("rangeKm", value)}
              />
              <NumberField
                label={inputLabels.systemLossDb.label}
                help={inputLabels.systemLossDb.help}
                value={inputs.systemLossDb}
                type="number"
                unit="dB"
                min={0}
                max={60}
                step={0.5}
                onChange={(value) => updateInput("systemLossDb", value)}
              />
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white/80 p-5 shadow-[0_18px_46px_rgba(15,23,42,0.04)] sm:p-7">
          <div className="border-b border-slate-200 pb-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">Results</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900">Received power</h3>
          </div>

          <div className="mt-6 space-y-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Received power</p>
              <p className="mt-2 font-display text-4xl font-semibold tracking-[-0.06em] text-slate-900">
                {formatDbm(receivedPowerDbm)}
              </p>
              <p className="mt-2 text-base text-slate-600">{formatScientific(receivedPowerW, 2)}</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">Wavelength</p>
                <p className="mt-3 text-2xl font-semibold text-slate-900">{formatWavelength(wavelengthM)}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">Range</p>
                <p className="mt-3 text-2xl font-semibold text-slate-900">{inputs.rangeKm.toFixed(1)} km</p>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
            <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-slate-500">
              <span>Received power vs. range</span>
              <span>{inputs.rangeKm.toFixed(1)} km</span>
            </div>
            <svg viewBox="0 0 100 100" className="h-48 w-full overflow-visible" role="img" aria-label="Received power versus range chart">
              <line x1="10" y1="90" x2="90" y2="90" stroke="#cbd5e1" strokeWidth="0.8" />
              <line x1="10" y1="15" x2="10" y2="90" stroke="#cbd5e1" strokeWidth="0.8" />
              <path d={chartPath} fill="none" stroke="#f5f5f5" strokeWidth="1.6" strokeLinecap="round" />
              {chartValues.slice(0, 6).map((point, index) => {
                const x = (index / (chartValues.length - 1)) * 100;
                const y = 100 - ((point.powerDbm - powerMin) / (powerMax - powerMin || 1)) * 80 - 10;
                return <circle key={`${point.rangeKm}-${index}`} cx={x} cy={y} r="0.9" fill="#f5f5f5" />;
              })}
            </svg>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Received power decreases rapidly as range increases because radar return strength varies approximately with the fourth power of range.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
