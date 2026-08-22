type StatusReadoutProps = {
  label: string;
  tone?: "active" | "neutral";
  className?: string;
};

/**
 * A telemetry-style status line: a pulsing indicator dot paired with
 * tracked-out monospace text. Used throughout the site as a section
 * eyebrow and status badge — a nod to the signal-readout displays
 * central to SIGINT/ELINT and radar work.
 */
export default function StatusReadout({
  label,
  tone = "neutral",
  className = "",
}: StatusReadoutProps) {
  const dotColor = tone === "active" ? "bg-cyan-400" : "bg-signal-400";

  return (
    <div
      className={`inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-fog-400 ${className}`}
    >
      <span className="relative flex h-2 w-2">
        <span
          aria-hidden="true"
          className={`absolute inline-flex h-full w-full animate-pulse-dot rounded-full ${dotColor}`}
        />
      </span>
      <span>{label}</span>
    </div>
  );
}
