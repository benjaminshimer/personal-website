import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/site/Reveal";
import { about, site } from "@/lib/site-content";

const cards = [
  { label: "EXPERIENCE", symbol: "◉", text: "OPIR, ELINT & radar-focused technical intelligence", href: "/experience" },
  { label: "PROJECTS", symbol: "▦", text: "Interactive radar and RF analysis tools", href: "/projects" },
  { label: "SKILLS", symbol: "◇", text: "Multi-INT analysis, signal exploitation & reporting", href: "/skills" },
] as const;

export default function AboutSection() {
  return <section id="about" className="flex items-start px-6 pb-[30px] pt-20 md:px-[60px] md:pl-[120px]">
    <div className="w-full"><div className="flex flex-col items-start justify-between gap-12 lg:flex-row lg:items-center lg:gap-8">
      <div className="w-full max-w-[600px]"><Reveal><div className="mb-4"><span className="font-mono text-[12px] tracking-[0.2em] text-white/36">ABOUT ME</span></div></Reveal><Reveal delay={70}><div className="text-[clamp(32px,5vw,46px)] font-extrabold leading-[1.03] tracking-[-0.025em] text-white/[0.96]"><div>Intelligence</div><div>Analyst</div></div></Reveal><Reveal delay={130}><p className="mt-[18px] max-w-[490px] text-[14px] leading-[1.75] text-white/58">{about.paragraph}</p></Reveal><Reveal delay={190}><div className="mt-[18px] inline-block w-fit rounded-[10px] border border-white/10 bg-white/[0.04] px-[25px] py-3 text-[12px] italic text-white/70">“{about.quote}”</div></Reveal><Reveal delay={250}><div className="mt-[18px] flex flex-wrap gap-[10px]"><Link href="/experience" className="rounded-lg border border-white/15 bg-white/5 px-[18px] py-[10px] text-[13px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10">View Experience</Link><Link href="/projects" className="rounded-lg border border-white/15 bg-white/5 px-[18px] py-[10px] text-[13px] font-semibold text-white transition-colors duration-200 hover:border-white/30 hover:bg-white/10">View Projects</Link></div></Reveal></div>
      <Reveal direction="right" className="flex w-full justify-center lg:w-[48%] lg:justify-end"><div className="rounded-full border border-white/10 p-3 lg:-translate-x-20"><Image src="/benjamin-shimer-profile.jpg" width={240} height={240} alt={`Portrait of ${site.name}`} className="block h-[240px] w-[240px] rounded-full object-cover" /></div></Reveal>
    </div><div className="mt-9 grid grid-cols-1 gap-[18px] sm:grid-cols-3">{cards.map((card, index) => <Reveal key={card.label} delay={90 + index * 70}><Link href={card.href} className="group relative flex min-h-[142px] flex-col items-center rounded-2xl border border-white/10 bg-white/[0.04] p-[18px] text-center transition duration-300 hover:-translate-y-1 hover:bg-white/[0.065]"><div className="mb-[10px] flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/10 font-mono text-[15px] text-white/65" aria-hidden="true">{card.symbol}</div><div className="font-mono text-[11px] tracking-[0.08em] text-white/75">{card.label}</div><p className="mt-2 max-w-[280px] text-[12px] leading-relaxed text-white/40">{card.text}</p><span className="absolute bottom-[14px] right-[14px] text-sm text-white/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span></Link></Reveal>)}</div><div className="mt-10 grid gap-3 border-t border-white/10 pt-6 font-mono text-[10px] tracking-[0.12em] text-white/32 sm:grid-cols-2"><div>CURRENT STUDY //<br /><span className="text-white/55">ELECTRICAL ENGINEERING TECHNOLOGY</span></div><div>TECHNICAL INTERESTS //<br /><span className="text-white/55">RADAR · RF · SIGNALS · SPACE SYSTEMS</span></div></div></div>
  </section>;
}
