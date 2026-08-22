import type { Metadata } from "next";
import InteriorPageShell from "@/components/site/InteriorPageShell";
import ProjectHeader from "@/components/projects/ProjectHeader";
import RFSignalTool from "@/components/projects/RFSignalTool";
import Reveal from "@/components/site/Reveal";

export const metadata: Metadata = { title: "RF Signal Visualizer | Benjamin H. Shimer", description: "Interactive synthetic RF pulse-train visualizer for exploring carrier frequency, pulse width, PRF, PRI, and duty-cycle relationships.", alternates: { canonical: "/projects/rf-signal-visualizer" } };

export default function RFSignalVisualizerPage() {
  return <InteriorPageShell><ProjectHeader eyebrow="SIGNAL ANALYSIS / RF" title="RF Signal Visualizer" description="Explore fundamental relationships between carrier frequency, pulse width, pulse repetition frequency, pulse repetition interval, and duty cycle through a synthetic time-domain signal display." tags={["RF", "SIGNALS", "PULSE TRAIN", "DSP"]} /><section className="px-6 pb-28 md:px-[60px] md:pl-[120px] md:pb-36"><div className="w-full max-w-[1320px]"><Reveal><RFSignalTool /></Reveal><Reveal delay={100}><div className="mt-8 grid gap-5 md:grid-cols-3">{[["RELATIONSHIP", "PRF = 1 / PRI"], ["DUTY CYCLE", "PW / PRI"], ["DATA", "Synthetic educational visualization only."]].map(([label, text]) => <div key={label} className="rounded-[20px] border border-white/10 bg-white/[0.035] p-5"><div className="font-mono text-[10px] tracking-[0.14em] text-white/[0.30]">{label}</div><p className="mt-3 font-mono text-[12px] leading-[1.75] text-white/[0.48]">{text}</p></div>)}</div></Reveal></div></section></InteriorPageShell>;
}
