import Link from "next/link";
import { LinkedInIcon } from "@/components/icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-navy-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-semibold text-fog-100">Benjamin Shimer</p>
          <p className="mt-1 font-mono text-xs tracking-wide text-fog-500">© {year} — All rights reserved.</p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="https://www.linkedin.com/in/benjaminshimer/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Benjamin Shimer on LinkedIn"
            className="rounded-md p-2 text-fog-400 transition-colors hover:text-signal-400"
          >
            <LinkedInIcon className="h-[18px] w-[18px]" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
