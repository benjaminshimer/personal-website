import type { Metadata } from "next";
import InteriorPageShell from "@/components/site/InteriorPageShell";
import ProjectHeader from "@/components/projects/ProjectHeader";
import RadarEquationTool from "@/components/projects/RadarEquationTool";
import Reveal from "@/components/site/Reveal";

export const metadata: Metadata = { title: "Radar Equation Calculator | Benjamin H. Shimer", description: "Interactive educational monostatic radar-equation calculator with received-power, wavelength, and range visualization.", alternates: { canonical: "/projects/radar-equation-calculator" } };

export default function RadarEquationCalculatorPage() {
  return <InteriorPageShell><ProjectHeader eyebrow="RADAR ANALYSIS / ENGINEERING" title="Radar Equation Calculator" description="Explore how transmit power, antenna gain, frequency, radar cross section, range, and system losses influence estimated received power in the standard monostatic radar equation." tags={["RADAR", "RF", "LINK BUDGET", "ENGINEERING"]} /><section className="px-6 pb-28 md:px-[60px] md:pl-[120px] md:pb-36"><div className="w-full max-w-[1320px]"><Reveal><RadarEquationTool /></Reveal><Reveal delay={100}><div className="mt-8 grid gap-5 md:grid-cols-3">{[["MODEL", "Standard monostatic radar equation using idealized scalar parameters."], ["PURPOSE", "Visualize sensitivity to range and other fundamental radar parameters."], ["DATA", "Generic educational values only. No operational system presets are included."]].map(([label, text]) => <div key={label} className="rounded-[20px] border border-white/10 bg-white/[0.035] p-5"><div className="font-mono text-[10px] tracking-[0.14em] text-white/[0.30]">{label}</div><p className="mt-3 text-[12px] leading-[1.75] text-white/[0.44]">{text}</p></div>)}</div></Reveal></div></section></InteriorPageShell>;
}
