import Link from "next/link";
import Reveal from "@/components/site/Reveal";

type ProjectHeaderProps = { eyebrow: string; title: string; description: string; tags: readonly string[] };

export default function ProjectHeader({ eyebrow, title, description, tags }: ProjectHeaderProps) {
  return <header className="px-6 pb-10 pt-[150px] md:px-[60px] md:pl-[120px] md:pt-[165px]"><div className="w-full max-w-[1320px]"><Reveal><Link href="/projects" className="mb-8 inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-white/[0.32] transition-colors hover:text-white">← ALL PROJECTS</Link></Reveal><Reveal delay={60}><div className="font-mono text-[10px] tracking-[0.18em] text-white/[0.32]">{eyebrow}</div></Reveal><Reveal delay={110}><h1 className="mt-4 max-w-[920px] text-[clamp(36px,5vw,58px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-white/[0.96]">{title}</h1></Reveal><Reveal delay={160}><p className="mt-5 max-w-[680px] text-[14px] leading-[1.85] text-white/[0.52] [text-wrap:pretty]">{description}</p></Reveal><Reveal delay={210}><div className="mt-6 flex flex-wrap gap-2">{tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-[6px] font-mono text-[10px] text-white/[0.42]">{tag}</span>)}</div></Reveal></div></header>;
}
