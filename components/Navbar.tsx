"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LinkedInIcon, MenuIcon, CloseIcon } from "@/components/icons";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#profile-heading", label: "About" },
  { href: "/#showcase", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed left-1/2 top-5 z-50 w-[calc(100%-2rem)] max-w-[1320px] -translate-x-1/2">
      <div className="flex min-h-14 items-center justify-between rounded-full border border-white/10 bg-[#0d0d0d]/85 px-4 py-2 backdrop-blur-xl sm:px-7">
        <Link
          href="/"
          className="font-mono text-[12px] tracking-[0.1em] text-white/60 transition-colors hover:text-white"
        >
          benjaminshimer.com
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = link.href === "/" ? pathname === "/" : pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative rounded-full px-3 py-2 font-mono text-[12px] tracking-[0.08em] transition-colors ${
                  isActive ? "text-white after:absolute after:bottom-0 after:left-3 after:right-3 after:h-px after:bg-white" : "text-white/50 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="https://www.linkedin.com/in/benjaminshimer/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Benjamin H. Shimer on LinkedIn"
            className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 transition-colors hover:border-white/30 hover:text-white"
          >
            <LinkedInIcon className="h-[16px] w-[16px]" />
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="rounded-full border border-white/10 bg-white/5 p-2 text-white lg:hidden"
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`mt-2 grid overflow-hidden rounded-3xl border border-white/10 bg-[#0d0d0d]/95 transition-[grid-template-rows] duration-300 ease-out lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <nav aria-label="Mobile" className="min-h-0 overflow-hidden">
            <ul className="flex flex-col px-5 py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                    className={`block border-b border-white/10 py-3.5 font-mono text-sm ${
                    pathname === link.href ? "text-white" : "text-white/55"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4 px-5 pb-5 pt-2">
            <Link
              href="https://www.linkedin.com/in/benjaminshimer/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Benjamin H. Shimer on LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-700"
            >
              <LinkedInIcon className="h-4 w-4" />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
