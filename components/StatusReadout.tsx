type StatusReadoutProps = {
  label: string;
  tone?: "active" | "neutral";
  className?: string;
};

export default function StatusReadout({
  label,
  tone = "neutral",
  className = "",
}: StatusReadoutProps) {
  const dotColor = tone === "active" ? "bg-white/80" : "bg-white/50";

  return (
    <div
      className={`inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-white/50 ${className}`}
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
