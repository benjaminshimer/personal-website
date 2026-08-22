import Link from "next/link";
import Reveal from "@/components/site/Reveal";

type InteriorPageHeaderProps = { eyebrow: string; title: string; description: string };

export default function InteriorPageHeader({ eyebrow, title, description }: InteriorPageHeaderProps) {
  return <header className="px-6 pb-12 pt-[150px] md:px-[60px] md:pb-14 md:pl-[120px] md:pt-[165px]"><div className="w-full max-w-[1320px]"><Reveal><Link href="/" className="mb-8 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-white/[0.32] transition-colors hover:text-white">← BACK HOME</Link></Reveal><Reveal delay={60}><div className="mb-4 font-mono text-[11px] uppercase tracking-[0.20em] text-white/[0.34]">{eyebrow}</div></Reveal><Reveal delay={110}><h1 className="max-w-[850px] text-[clamp(36px,5vw,58px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-white/[0.96]">{title}</h1></Reveal><Reveal delay={170}><p className="mt-5 max-w-[620px] text-[14px] leading-[1.85] text-white/[0.52] [text-wrap:pretty]">{description}</p></Reveal><Reveal delay={220}><div className="mt-8 h-px w-full max-w-[1320px] bg-white/10" /></Reveal></div></header>;
}
