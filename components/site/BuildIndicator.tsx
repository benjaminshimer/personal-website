export default function BuildIndicator() {
  const buildVersion = "1.0.0";
  const buildDate = "22 AUG 2026";
  
  return (
    <div className="font-mono text-[9px] tracking-[0.08em] text-white/[0.28] flex items-center gap-2">
      <span className="inline-flex items-center gap-1.5">
        <span className="inline-block h-1 w-1 rounded-full bg-white/40 opacity-75" />
        SYSTEM ONLINE
      </span>
      <span className="text-white/[0.18]">•</span>
      <span>SIGNAL // NOMINAL</span>
      <span className="text-white/[0.18]">•</span>
      <span>BUILD // {buildVersion}</span>
      <span className="text-white/[0.18]">•</span>
      <span>UPDATED // {buildDate}</span>
    </div>
  );
}
