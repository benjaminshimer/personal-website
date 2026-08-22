export const SPEED_OF_LIGHT = 299_792_458;

export function finiteNumber(value: number, fallback = 0) { return Number.isFinite(value) ? value : fallback; }
export function positiveNumber(value: number, fallback: number, minimum = Number.EPSILON) { return !Number.isFinite(value) ? fallback : Math.max(value, minimum); }
export function dbToLinear(db: number) { return Math.pow(10, db / 10); }
export function wattsToDbm(watts: number) { return !Number.isFinite(watts) || watts <= 0 ? null : 10 * Math.log10(watts * 1000); }
export function formatEngineering(value: number | null, unit = "") {
  if (value === null || !Number.isFinite(value)) return "—";
  const absolute = Math.abs(value);
  let formatted: string;
  if (absolute !== 0 && absolute < 0.001) formatted = value.toExponential(3);
  else if (absolute >= 1_000_000) formatted = value.toExponential(3);
  else if (absolute >= 1000) formatted = value.toLocaleString("en-US", { maximumFractionDigits: 2 });
  else formatted = value.toLocaleString("en-US", { maximumFractionDigits: 4 });
  return unit ? `${formatted} ${unit}` : formatted;
}

export type RadarInputs = { transmitPowerW: number; antennaGainDb: number; frequencyGHz: number; radarCrossSectionM2: number; rangeKm: number; systemLossDb: number };
export type RadarResult = { wavelengthM: number; receivedPowerW: number; receivedPowerDbm: number | null };

export function calculateRadarEquation(input: RadarInputs): RadarResult {
  const transmitPowerW = positiveNumber(input.transmitPowerW, 1000);
  const gainLinear = dbToLinear(finiteNumber(input.antennaGainDb, 30));
  const frequencyHz = positiveNumber(input.frequencyGHz, 10) * 1e9;
  const radarCrossSectionM2 = positiveNumber(input.radarCrossSectionM2, 1);
  const rangeM = positiveNumber(input.rangeKm, 100) * 1000;
  const lossLinear = dbToLinear(finiteNumber(input.systemLossDb, 3));
  const wavelengthM = SPEED_OF_LIGHT / frequencyHz;
  const numerator = transmitPowerW * Math.pow(gainLinear, 2) * Math.pow(wavelengthM, 2) * radarCrossSectionM2;
  const denominator = Math.pow(4 * Math.PI, 3) * Math.pow(rangeM, 4) * lossLinear;
  const receivedPowerW = numerator / denominator;
  return { wavelengthM: finiteNumber(wavelengthM, 0), receivedPowerW: finiteNumber(receivedPowerW, 0), receivedPowerDbm: wattsToDbm(receivedPowerW) };
}

export function clamp(value: number, min: number, max: number) { return Math.min(Math.max(value, min), max); }
