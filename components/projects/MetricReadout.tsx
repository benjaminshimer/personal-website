type MetricReadoutProps = { label: string; value: string; detail?: string; emphasized?: boolean };

export default function MetricReadout({ label, value, detail, emphasized = false }: MetricReadoutProps) {
  return <div className={`rounded-[18px] border border-white/10 p-4 ${emphasized ? "bg-white/[0.07]" : "bg-black/20"}`}><div className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/[0.30]">{label}</div><div className={`mt-3 break-all font-mono tracking-[-0.03em] ${emphasized ? "text-[22px] text-white/[0.94]" : "text-[18px] text-white/[0.78]"}`}>{value}</div>{detail ? <div className="mt-2 text-[10px] leading-relaxed text-white/[0.28]">{detail}</div> : null}</div>;
}
