export const SPEED_OF_LIGHT_M_S = 299_792_458;

export function clamp(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return min;
  return Math.min(Math.max(value, min), max);
}

export function linearFromDb(valueDb: number) {
  return 10 ** (valueDb / 10);
}

export function wattsToDbm(watts: number) {
  if (!Number.isFinite(watts) || watts <= 0) return -200;
  return 10 * Math.log10(watts / 0.001);
}

export function formatScientific(value: number, digits = 2) {
  if (!Number.isFinite(value) || value <= 0) return "0.00 × 10⁰ W";

  const exponent = Math.floor(Math.log10(value));
  const mantissa = value / 10 ** exponent;
  return `${mantissa.toFixed(digits)} × 10^${exponent} W`;
}

export function formatNumber(value: number, maximumFractionDigits = 2) {
  if (!Number.isFinite(value)) return "0";
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits,
    minimumFractionDigits: value >= 100 ? 0 : 1,
  }).format(value);
}

export type RadarInputs = {
  transmitPowerW: number;
  antennaGainDb: number;
  frequencyHz: number;
  radarCrossSectionM2: number;
  rangeKm: number;
  systemLossDb: number;
};

export function wavelengthMeters(frequencyHz: number) {
  const safeFrequency = clamp(Math.abs(frequencyHz), 1, Number.MAX_SAFE_INTEGER);
  return SPEED_OF_LIGHT_M_S / safeFrequency;
}

export function radarReceivedPowerWatts({
  transmitPowerW,
  antennaGainDb,
  frequencyHz,
  radarCrossSectionM2,
  rangeKm,
  systemLossDb,
}: RadarInputs) {
  const safePower = clamp(transmitPowerW, 0.000001, 1_000_000_000);
  const gainLinear = linearFromDb(clamp(antennaGainDb, 0, 60));
  const lambda = wavelengthMeters(frequencyHz);
  const rcs = clamp(radarCrossSectionM2, 0.001, 1_000_000);
  const rangeM = clamp(rangeKm, 0.1, 1_000_000) * 1000;
  const lossLinear = linearFromDb(clamp(systemLossDb, 0, 60));

  const numerator = safePower * gainLinear ** 2 * lambda ** 2 * rcs;
  const denominator = (4 * Math.PI) ** 3 * rangeM ** 4 * lossLinear;

  if (!Number.isFinite(numerator) || !Number.isFinite(denominator) || denominator === 0) {
    return 0;
  }

  return numerator / denominator;
}

export function generateRadarChartValues(input: RadarInputs) {
  const maxRange = Math.max(input.rangeKm * 3, 20);
  const rangeValues = Array.from({ length: 40 }, (_, index) => {
    const rangeKm = 0.2 + (index / 39) * maxRange;
    const power = radarReceivedPowerWatts({ ...input, rangeKm });
    return {
      rangeKm,
      powerW: power,
      powerDbm: wattsToDbm(power),
    };
  });

  return rangeValues;
}

export function formatDbm(value: number) {
  if (!Number.isFinite(value)) return "0 dBm";
  return `${value.toFixed(1)} dBm`;
}

export function formatWavelength(wavelengthM: number) {
  if (!Number.isFinite(wavelengthM) || wavelengthM <= 0) return "0.00 m";
  return `${wavelengthM.toFixed(2)} m`;
}

export type RFInputState = {
  carrierFrequencyHz: number;
  pulseWidthUs: number;
  prfHz: number;
  priUs: number;
  dutyCyclePercent: number;
};

export function derivedRFFromPrf(prfHz: number, pulseWidthUs: number) {
  const safePrf = clamp(prfHz, 1, 100_000_000);
  const safePulseWidthUs = clamp(pulseWidthUs, 0.1, 100_000);
  const priUs = 1_000_000 / safePrf;
  const dutyCycle = (safePulseWidthUs / priUs) * 100;

  return {
    priUs,
    dutyCyclePercent: clamp(dutyCycle, 0, 100),
  };
}

export function derivedRFFromPri(priUs: number, pulseWidthUs: number) {
  const safePriUs = clamp(priUs, 0.1, 1_000_000);
  const safePulseWidthUs = clamp(pulseWidthUs, 0.1, safePriUs);
  const prfHz = 1_000_000 / safePriUs;
  const dutyCycle = (safePulseWidthUs / safePriUs) * 100;

  return {
    prfHz,
    dutyCyclePercent: clamp(dutyCycle, 0, 100),
  };
}

export function formatPulseWidthUs(value: number) {
  return `${value.toFixed(2)} µs`;
}

export function formatPrf(value: number) {
  if (value >= 1000) return `${(value / 1000).toFixed(2)} kHz`;
  return `${value.toFixed(0)} Hz`;
}

export function formatPriUs(value: number) {
  const safeValue = clamp(value, 0.1, 100_000);
  if (safeValue >= 1000) return `${(safeValue / 1000).toFixed(2)} ms`;
  return `${safeValue.toFixed(2)} µs`;
}

export function formatDutyCycle(value: number) {
  return `${clamp(value, 0, 100).toFixed(2)}%`;
}

export function formatFrequencyHz(valueHz: number) {
  if (!Number.isFinite(valueHz) || valueHz <= 0) return "0 MHz";
  if (valueHz >= 1_000_000) return `${(valueHz / 1_000_000).toFixed(2)} GHz`;
  return `${(valueHz / 1_000_000).toFixed(2)} MHz`;
}
