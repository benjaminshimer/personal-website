import Link from "next/link";
import BuildIndicator from "@/components/site/BuildIndicator";
import { site } from "@/lib/site-content";

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 px-6 py-8 md:px-[60px] md:pl-[120px]">
      <div className="flex w-full max-w-[1320px] flex-col gap-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-mono text-[11px] tracking-[0.08em] text-white/[0.38]">© 2026 {site.name}</div>
            <div className="mt-1 text-[11px] text-white/[0.25]">Technical Intelligence · Dayton, Ohio</div>
          </div>
          <div className="flex items-center gap-5 font-mono text-[11px] text-white/[0.38]">
            <Link href="/" className="transition-colors hover:text-white">Home</Link>
            <Link href="/projects" className="transition-colors hover:text-white">Projects</Link>
            <Link href="/contact" className="transition-colors hover:text-white">Contact</Link>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">LinkedIn ↗</a>
          </div>
        </div>
        <div className="border-t border-white/5 pt-4">
          <BuildIndicator />
        </div>
      </div>
    </footer>
  );
}
