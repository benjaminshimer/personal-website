"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site-content";

const links = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

const portfolioLinks = [
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Education", href: "/education" },
] as const;

const mobileMenuItems = [
  { label: "Home", href: "/" },
  { label: "Portfolio", items: [
    { label: "Experience", href: "/experience" },
    { label: "Projects", href: "/projects" },
    { label: "Skills", href: "/skills" },
    { label: "Education", href: "/education" },
  ]},
  { label: "Contact", href: "/contact" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState("home");
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobilePortfolioOpen, setMobilePortfolioOpen] = useState(false);
  const portfolioRef = useRef<HTMLDivElement>(null);
  const portfolioTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isHome) return;
    const sections = [...links.map(({ id }) => id), "portfolio"].map((id) => document.getElementById(id)).filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]?.target.id) setActive(visible[0].target.id);
    }, { threshold: [0.2, 0.4, 0.6], rootMargin: "-20% 0px -55% 0px" });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPortfolioOpen(false);
        setMobileMenuOpen(false);
        setMobilePortfolioOpen(false);
        portfolioTriggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  const scrollTo = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!isHome) return;
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="fixed z-50" style={{ top: "max(12px, env(safe-area-inset-top))", left: "12px", right: "12px" }}>
      {/* DESKTOP NAVBAR */}
      <div className="hidden md:flex w-full items-center justify-between rounded-full border border-white/10 bg-[rgba(13,13,13,0.5)] px-[30px] py-[10px] backdrop-blur-[12px] -webkit-backdrop-filter-[12px]">
        <Link href="/" className="font-mono text-[13px] tracking-[0.1em] text-white/58 transition-colors hover:text-white">{site.domain}</Link>
        <div className="flex items-center gap-10">
          {links.slice(0, 2).map(({ id, label, href }) => {
            const selected = isHome && active === id;
            return <Link key={id} href={isHome ? href : `/${href}`} onClick={(event) => scrollTo(event, id)} className={`group relative pb-1 font-mono text-[13px] tracking-[0.08em] transition-colors duration-200 ${selected ? "text-white" : "text-white/55 hover:text-white"}`}>{label}<span className={`absolute bottom-0 left-0 h-px w-full origin-left bg-white transition-transform duration-[250ms] ${selected ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} /></Link>;
          })}
          <div ref={portfolioRef} className="relative" onMouseEnter={() => setPortfolioOpen(true)} onMouseLeave={() => setPortfolioOpen(false)} onBlur={(event) => { if (!portfolioRef.current?.contains(event.relatedTarget as Node | null)) setPortfolioOpen(false); }}>
            <button ref={portfolioTriggerRef} type="button" aria-expanded={portfolioOpen} aria-controls="portfolio-menu" onClick={() => setPortfolioOpen((open) => !open)} onFocus={() => setPortfolioOpen(true)} className={`group relative pb-1 font-mono text-[13px] tracking-[0.08em] transition-colors duration-200 ${active === "portfolio" ? "text-white" : "text-white/55 hover:text-white"}`}>
              Portfolio <span className={`inline-block transition-transform duration-[150ms] ${portfolioOpen ? "rotate-180" : ""}`}>▾</span>
              <span className={`absolute bottom-0 left-0 h-px w-full origin-left bg-white transition-transform duration-[250ms] ${active === "portfolio" || portfolioOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
            </button>
            <div id="portfolio-menu" role="menu" className={`absolute right-0 top-full mt-0 min-w-44 origin-top-right rounded-2xl border border-white/10 bg-[rgba(13,13,13,0.96)] p-2 shadow-2xl backdrop-blur-xl transition duration-200 ${portfolioOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0"}`}>
              {portfolioLinks.map((link) => <Link key={link.href} href={link.href} role="menuitem" onClick={() => setPortfolioOpen(false)} className="block rounded-xl px-3 py-2.5 font-mono text-xs text-white/55 transition-colors hover:bg-white/[0.06] hover:text-white">{link.label}</Link>)}
            </div>
          </div>
          <Link href={isHome ? "#contact" : "/#contact"} onClick={(event) => scrollTo(event, "contact")} className={`group relative pb-1 font-mono text-[13px] tracking-[0.08em] transition-colors duration-200 ${isHome && active === "contact" ? "text-white" : "text-white/55 hover:text-white"}`}>Contact<span className={`absolute bottom-0 left-0 h-px w-full origin-left bg-white transition-transform duration-[250ms] ${isHome && active === "contact" ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} /></Link>
        </div>
      </div>

      {/* MOBILE NAVBAR */}
      <div className="md:hidden w-full rounded-2xl border border-white/10 bg-[rgba(13,13,13,0.6)] backdrop-blur-xl -webkit-backdrop-filter-xl">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/" className="font-mono text-[11px] tracking-[0.1em] text-white/58 transition-colors hover:text-white">{site.domain}</Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="font-mono text-[11px] tracking-[0.08em] text-white/55 transition-colors hover:text-white p-2"
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            MENU
          </button>
        </div>

        {/* MOBILE MENU DROPDOWN */}
        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[rgba(13,13,13,0.8)]">
            {mobileMenuItems.map((item) => {
              const hasSubmenu = "items" in item;
              return (
                <div key={item.label}>
                  {hasSubmenu ? (
                    <>
                      <button
                        onClick={() => setMobilePortfolioOpen(!mobilePortfolioOpen)}
                        className="w-full px-4 py-3 text-left font-mono text-[12px] tracking-[0.08em] text-white/55 transition-colors hover:bg-white/5 hover:text-white flex items-center justify-between"
                      >
                        {item.label}
                        <span className={`transition-transform duration-200 ${mobilePortfolioOpen ? "rotate-180" : ""}`}>▾</span>
                      </button>
                      {mobilePortfolioOpen && (
                        <div className="bg-black/30 border-t border-white/5">
                          {item.items.map((subitem) => (
                            <Link
                              key={subitem.href}
                              href={subitem.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block px-6 py-2.5 font-mono text-[11px] tracking-[0.08em] text-white/40 transition-colors hover:bg-white/5 hover:text-white/70"
                            >
                              {subitem.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-4 py-3 font-mono text-[12px] tracking-[0.08em] text-white/55 transition-colors hover:bg-white/5 hover:text-white border-t border-white/5"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
