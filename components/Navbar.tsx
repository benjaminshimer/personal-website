"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LinkedInIcon, MenuIcon, CloseIcon } from "@/components/icons";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/experience", label: "Experience" },
  { href: "/skills", label: "Skills" },
  { href: "/education", label: "Education" },
  { href: "/projects", label: "Projects" },
  { href: "/writing", label: "Writing" },
  { href: "/reading", label: "Reading" },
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
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-navy-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-display text-[15px] font-semibold tracking-tight text-fog-100 transition-colors hover:text-signal-400"
        >
          Benjamin Shimer
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-fog-100"
                    : "text-fog-400 hover:text-fog-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="ml-2 flex items-center gap-1 border-l border-white/10 pl-3">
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
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="rounded-md p-2 text-fog-100 md:hidden"
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`grid overflow-hidden border-b border-white/[0.06] bg-navy-950 transition-[grid-template-rows] duration-300 ease-out md:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <nav aria-label="Mobile" className="min-h-0 overflow-hidden">
          <ul className="flex flex-col px-6 py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block border-b border-white/[0.05] py-3.5 text-base font-medium ${
                    pathname === link.href ? "text-fog-100" : "text-fog-400"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4 px-6 pb-6 pt-2">
            <Link
              href="https://www.linkedin.com/in/benjaminshimer/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Benjamin Shimer on LinkedIn"
              className="rounded-md p-2 text-fog-400"
            >
              <LinkedInIcon className="h-5 w-5" />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
