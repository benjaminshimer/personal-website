import Link from "next/link";
import { LinkedInIcon } from "@/components/icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black/20">
      <div className="page-shell flex flex-col items-center gap-4 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="font-mono text-sm tracking-[0.08em] text-white/80">Benjamin H. Shimer</p>
          <p className="mt-1 font-mono text-[11px] text-white/40">Technical Intelligence Analyst</p>
        </div>

        <div className="flex items-center gap-4 font-mono text-[11px] text-white/45">
          <Link
            href="https://www.linkedin.com/in/benjaminshimer/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Benjamin H. Shimer on LinkedIn"
            className="inline-flex items-center gap-2 transition-colors hover:text-white"
          >
            <LinkedInIcon className="h-[15px] w-[15px]" />
            <span>LinkedIn</span>
          </Link>
          <span aria-hidden="true">•</span>
          <span>© {year} Benjamin H. Shimer</span>
        </div>
      </div>
    </footer>
  );
}
