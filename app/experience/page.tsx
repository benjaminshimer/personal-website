import type { Metadata } from "next";
import Image from "next/image";
import InteriorPageHeader from "@/components/site/InteriorPageHeader";
import InteriorPageShell from "@/components/site/InteriorPageShell";
import Reveal from "@/components/site/Reveal";
import { experience } from "@/lib/site-content";

export const metadata: Metadata = { title: "Experience | Benjamin H. Shimer", description: "Professional technical intelligence experience spanning OPIR, ELINT, radar analysis, scientific and technical intelligence, missile intelligence, and technical reporting.", alternates: { canonical: "/experience" } };

const orderedExperience = [...experience].sort((a, b) => {
  if (a.company === "Altamira Technologies Corporation") return -1;
  if (b.company === "Altamira Technologies Corporation") return 1;
  if (a.company === "United States Air Force") return -1;
  if (b.company === "United States Air Force") return 1;
  return 0;
});

export default function ExperiencePage() {
  return <InteriorPageShell><InteriorPageHeader eyebrow="EXPERIENCE" title="Professional Experience" description="Technical intelligence experience across OPIR, ELINT, radar analysis, scientific and technical intelligence, and mission-focused analytic reporting." /><section className="px-6 pb-28 md:px-[60px] md:pl-[120px] md:pb-36"><div className="w-full max-w-[1320px] space-y-8">{orderedExperience.map((item, index) => <Reveal key={`${item.company}-${item.role}`} delay={index * 90}><article className="relative overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl md:p-8"><div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.055),transparent_42%)]" /><div className="relative z-[1] grid gap-8 lg:grid-cols-[220px_1fr] lg:gap-12"><aside><div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/[0.34]">{String(index + 1).padStart(2, "0")}</div><div className="mt-5 font-mono text-[11px] leading-relaxed text-white/[0.52]">{item.dates}</div><div className="mt-2 text-[12px] leading-relaxed text-white/[0.30]">{item.location}</div></aside><div><div className="flex items-start justify-between gap-4"><div className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/[0.34]">{item.company}</div><Image src={item.company === "Altamira Technologies Corporation" ? "/altamira_corporation_logo.jpg" : "/240801-F-DQ331-0002.png"} width={96} height={96} alt={`${item.company} logo`} className={`h-16 w-16 shrink-0 object-contain sm:h-20 sm:w-20 md:h-24 md:w-24 ${item.company === "Altamira Technologies Corporation" ? "rounded-full" : ""}`} /></div><h2 className="mt-2 max-w-[760px] text-[clamp(24px,3vw,36px)] font-bold leading-[1.1] tracking-[-0.025em] text-white/[0.94]">{item.role}</h2><p className="mt-5 max-w-[780px] text-[14px] leading-[1.8] text-white/[0.52]">{item.summary}</p><div className="mt-7 border-t border-white/10 pt-6"><div className="mb-4 font-mono text-[10px] tracking-[0.14em] text-white/[0.30]">SELECTED RESPONSIBILITIES</div><ul className="space-y-3">{item.details.map((detail) => <li key={detail} className="grid grid-cols-[12px_1fr] gap-3 text-[13px] leading-[1.75] text-white/[0.50]"><span className="font-mono text-white/[0.28]" aria-hidden="true">+</span><span>{detail}</span></li>)}</ul></div><div className="mt-7 flex flex-wrap gap-2">{item.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 bg-black/20 px-3 py-1 font-mono text-[10px] text-white/[0.42]">{tag}</span>)}</div></div></div></article></Reveal>)}</div></section></InteriorPageShell>;

}
