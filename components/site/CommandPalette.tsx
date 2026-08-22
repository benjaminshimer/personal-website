"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useCallback } from "react";

const destinations = [
  { section: "PAGES", items: [
    { name: "Home", href: "/" },
    { name: "Experience", href: "/experience" },
    { name: "Projects", href: "/projects" },
    { name: "Skills", href: "/skills" },
    { name: "Education", href: "/education" },
    { name: "Contact", href: "/#contact" },
  ]},
  { section: "TOOLS / PROJECTS", items: [
    { name: "Radar Equation Calculator", href: "/projects/radar-equation-calculator" },
    { name: "RF Signal Visualizer", href: "/projects/rf-signal-visualizer" },
    { name: "Analysis of Competing Hypotheses (ACH) Workbench", href: "/projects/ach-workbench" },
  ]},
  { section: "CONNECT", items: [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/benjaminshimer/" },
  ]},
] as const;

type FlatItem = { name: string; href: string; section: string };
const flatItems: FlatItem[] = destinations.flatMap(d => d.items.map(item => ({ ...item, section: d.section })));

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const filtered = search.trim() === "" ? flatItems : flatItems.filter(item => 
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleClosePalette = useCallback(() => {
    setIsOpen(false);
  }, []);

  const handleTogglePalette = useCallback(() => {
    setIsOpen(prev => !prev);
    setSearch("");
    setSelected(0);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const inForm = target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.contentEditable === "true";

      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        handleTogglePalette();
      } else if (e.key === "/" && !inForm) {
        e.preventDefault();
        handleTogglePalette();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleTogglePalette]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelected(0);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        e.preventDefault();
        handleClosePalette();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelected(prev => (prev + 1) % filtered.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelected(prev => (prev - 1 + filtered.length) % filtered.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filtered[selected]) {
          const item = filtered[selected];
          if (item.href.startsWith("http")) {
            window.open(item.href, "_blank");
          } else {
            router.push(item.href);
          }
          handleClosePalette();
        }
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen, filtered, selected, router, handleClosePalette]);

  const handleClickOutside = (e: React.MouseEvent) => {
    if (dialogRef.current && !dialogRef.current.contains(e.target as Node)) {
      handleClosePalette();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={handleClickOutside}
      role="presentation"
    >
      <div
        ref={dialogRef}
        className="w-full max-w-[580px] rounded-[24px] border border-white/10 bg-[rgba(13,13,13,0.96)] shadow-2xl backdrop-blur-xl"
        role="dialog"
        aria-labelledby="command-palette-title"
      >
        <div className="border-b border-white/10 p-6">
          <h2 id="command-palette-title" className="mb-4 font-mono text-[11px] tracking-[0.12em] text-white/40 uppercase">
            NAVIGATE //
          </h2>
          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelected(0);
            }}
            placeholder="Search pages and tools..."
            className="w-full bg-transparent font-mono text-[14px] text-white placeholder-white/30 outline-none"
            aria-label="Search destinations"
          />
        </div>

        <div className="max-h-[400px] overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="px-6 py-8 text-center font-mono text-[12px] text-white/30">
              No results found
            </div>
          ) : (
            destinations.map((group) => {
              const groupItems = group.items.filter(item => filtered.some(f => f.href === item.href));
              if (groupItems.length === 0) return null;

              return (
                <div key={group.section}>
                  <div className="border-t border-white/5 px-6 py-3 font-mono text-[9px] tracking-[0.12em] text-white/25 uppercase">
                    {group.section}
                  </div>
                  {groupItems.map((item) => {
                    const index = filtered.findIndex(f => f.href === item.href);
                    const isSelected = index === selected;

                    return (
                      <button
                        key={item.href}
                        onClick={() => {
                          if (item.href.startsWith("http")) {
                            window.open(item.href, "_blank");
                          } else {
                            router.push(item.href);
                          }
                          handleClosePalette();
                        }}
                        className={`w-full px-6 py-3 text-left transition-colors ${
                          isSelected
                            ? "bg-white/10 text-white"
                            : "text-white/55 hover:bg-white/5 hover:text-white/75"
                        }`}
                        role="option"
                        aria-selected={isSelected}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[13px]">{item.name}</span>
                          {item.href.startsWith("http") && (
                            <span className="font-mono text-[11px] text-white/25">↗</span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        <div className="border-t border-white/10 px-6 py-3 font-mono text-[9px] tracking-[0.08em] text-white/25">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-white/40">⌘K</span>
              <span className="mx-2">open/close</span>
              <span className="text-white/40">↵</span>
              <span className="mx-2">select</span>
              <span className="text-white/40">↑↓</span>
              <span className="mx-2">navigate</span>
            </div>
            <span className="text-white/20">ESC close</span>
          </div>
        </div>
      </div>
    </div>
  );
}
