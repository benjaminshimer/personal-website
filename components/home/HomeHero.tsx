import Link from "next/link";
import BadgeMount from "@/components/3d/BadgeMount";
import BootStatus from "@/components/site/BootStatus";
import Typewriter from "@/components/site/Typewriter";
import { hero, site } from "@/lib/site-content";

export default function HomeHero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-start overflow-hidden px-6 pb-20 pt-32 md:pl-[120px] md:pr-[60px]">
      <BadgeMount />
      <BootStatus />
      <div className="relative z-10 w-full md:max-w-[600px]">
        <div className="mb-5"><span className="font-mono text-[12px] uppercase tracking-[0.2em] text-[#8f4038] [text-shadow:0_0_8px_rgba(143,64,56,0.22)]"><span className="status-dot mr-2" aria-hidden="true">•</span>{hero.status}</span></div>
        <h1 className="m-0 text-[clamp(32px,6vw,62px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white/[0.96]">{hero.titlePrimary}</h1>
        <h1 className="mb-6 mt-0 text-[clamp(32px,6vw,62px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-white/55">{hero.titleSecondary}</h1>
        <div className="mb-3 min-h-[24px]"><Typewriter phrases={hero.phrases} /></div>
        <div className="mb-7 w-full max-w-[460px]"><p className="text-[14px] leading-[1.9] tracking-[0.01em] text-white/58 [text-wrap:pretty]">{hero.description}</p></div>
        <div className="mb-7 flex flex-wrap gap-2">{hero.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-[5px] font-mono text-[11px] text-white/58">{tag}</span>)}</div>
        <div className="flex flex-col gap-[6px]"><Link href="#portfolio" className="w-fit font-mono text-[13px] text-white/36 transition-colors hover:text-white">↓ explore my work below</Link><a href={site.linkedin} target="_blank" rel="noreferrer" className="w-fit font-mono text-[13px] text-white/36 transition-colors hover:text-white">↗ connect on LinkedIn</a></div>
      </div>
      <div className="pointer-events-none absolute bottom-[38px] left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center md:flex"><span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/36">SCROLL</span><span className="scroll-arrow mt-1 text-[16px] text-white/55">↓</span></div>
    </section>
  );
}
