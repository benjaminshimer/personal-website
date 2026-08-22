"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site-content";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (!isHome) return;
    const sections = links.map(({ id }) => document.getElementById(id)).filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]?.target.id) setActive(visible[0].target.id);
    }, { threshold: [0.2, 0.4, 0.6], rootMargin: "-20% 0px -55% 0px" });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  const scrollTo = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!isHome) return;
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="fixed left-4 right-4 top-5 z-50 md:left-[60px] md:right-[60px]">
      <div className="flex w-full items-center justify-between rounded-full border border-white/10 bg-[rgba(13,13,13,0.5)] px-4 py-[10px] backdrop-blur-[12px] md:px-[30px]">
        <Link href="/" className="font-mono text-[11px] tracking-[0.1em] text-white/58 transition-colors hover:text-white md:text-[13px]">{site.domain}</Link>
        <div className="flex items-center gap-3 sm:gap-5 md:gap-10">
          {links.map(({ id, label }) => {
            const selected = isHome && active === id;
            return <Link key={id} href={isHome ? `#${id}` : `/#${id}`} onClick={(event) => scrollTo(event, id)} className={`group relative pb-1 font-mono text-[10px] tracking-[0.08em] transition-colors duration-200 sm:text-[11px] md:text-[13px] ${selected ? "text-white" : "text-white/55 hover:text-white"}`}>
              {label}<span className={`absolute bottom-0 left-0 h-px w-full origin-left bg-white transition-transform duration-[250ms] ${selected ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
            </Link>;
          })}
        </div>
      </div>
    </nav>
  );
}
