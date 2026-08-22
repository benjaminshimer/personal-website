"use client";

import Link from "next/link";
import { useState } from "react";

const tabs = ["Projects", "Experience", "Skills", "Education"] as const;

type TabKey = (typeof tabs)[number];

const experienceItems = [
  {
    organization: "Altamira Technologies Corporation",
    title: "Persistent Infrared (PIR) Analyst",
    date: "May 2026 – Present",
    description:
      "Supporting NASIC through analysis of persistent infrared data, missile warning characterization, and operational reporting.",
  },
  {
    organization: "United States Air Force",
    title: "Scientific & Technical Intelligence Analyst",
    date: "Oct. 2023 – May 2026",
    description:
      "Analyzed electronic signals and radar activity to support technical intelligence, emitter identification, and mission reporting.",
  },
];

const technicalGroups = [
  {
    title: "Intelligence",
    items: [
      "Scientific & Technical Intelligence",
      "ELINT",
      "SIGINT",
      "OPIR",
      "Multi-INT Integration",
    ],
  },
  {
    title: "RF & Systems",
    items: ["Radar Theory", "Radar Signal Analysis", "Signal Processing", "Electronic Warfare"],
  },
  {
    title: "Analysis",
    items: [
      "Structured Analytic Techniques",
      "Threat Assessment",
      "Intelligence Reporting",
      "Technical Research",
    ],
  },
];

const trainingItems = [
  "SIGE-3813 — Electronic Attack",
  "SIGE-3812 — Scheduled Waveforms & Missile Guidance",
  "SIGE-3811 — Doppler Radar & Corridor Analysis",
  "SIGE-3810 — Intermediate Technical ELINT Analysis",
  "SIGE-2810 — Introduction to Radar Theory",
  "MATH-1030 — Mathematics for SIGINT",
  "Apprentice Electronic Signals Intelligence Analysis Course",
];

export default function HomeShowcase() {
  const [activeTab, setActiveTab] = useState<TabKey>("Projects");

  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl sm:p-6">
      <div className="mx-auto flex max-w-3xl gap-2 overflow-x-auto rounded-full border border-white/10 bg-black/20 p-2">
        {tabs.map((tab) => {
          const isActive = tab === activeTab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              aria-pressed={isActive}
              className={`flex-1 whitespace-nowrap rounded-full px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-all duration-300 ${
                isActive
                  ? "bg-white/10 text-white"
                  : "text-white/45 hover:text-white"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      <div key={activeTab} className="showcase-panel pt-8">
        {activeTab === "Experience" && (
          <div className="space-y-5">
            {experienceItems.map((item) => (
              <article key={item.organization} className="border-b border-slate-200 pb-5 last:border-b-0 last:pb-0">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">{item.organization}</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900">{item.title}</h3>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">{item.date}</span>
                </div>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">{item.description}</p>
              </article>
            ))}
            <div className="pt-2">
              <Link href="/experience" className="inline-flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white">
                View full experience <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        )}

        {activeTab === "Projects" && (
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-3xl font-semibold text-slate-900">Projects</h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
                Educational tools for exploring radar fundamentals and RF pulse behavior using synthetic, public-domain parameters.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                {
                  title: "Radar Equation Calculator",
                  summary: "Educational tool for exploring how radar parameters influence theoretical received signal power.",
                  href: "/projects/radar-equation-calculator",
                },
                {
                  title: "RF Signal Visualizer",
                  summary: "Interactive exploration of synthetic RF pulse characteristics, duty cycle, and repetition behavior.",
                  href: "/projects/rf-signal-visualizer",
                },
              ].map((item) => (
                <div key={item.title} className="group rounded-2xl border border-white/10 bg-black/20 p-4 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06]">
                  <svg viewBox="0 0 240 68" className="mb-4 h-16 w-full rounded-xl border border-white/10 bg-white/[0.02]" aria-hidden="true">
                    {item.title.startsWith("Radar") ? (
                      <path d="M12 16 C50 20 64 28 92 31 S150 43 228 55" fill="none" stroke="rgba(255,255,255,0.78)" strokeWidth="1.5" />
                    ) : (
                      <path d="M12 50 H42 V18 H58 V50 H88 V18 H104 V50 H134 V18 H150 V50 H180 V18 H196 V50 H228" fill="none" stroke="rgba(255,255,255,0.78)" strokeWidth="1.5" />
                    )}
                    <path d="M12 16H228M12 34H228M12 52H228" stroke="rgba(255,255,255,0.10)" strokeWidth="0.7" />
                  </svg>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-display text-xl font-semibold text-slate-900">{item.title}</p>
                      <p className="mt-1 text-sm text-slate-600">{item.summary}</p>
                    </div>
                    <Link href={item.href} className="inline-flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white">
                      Open project <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white">
              Explore projects <span aria-hidden="true">↗</span>
            </Link>
          </div>
        )}

        {activeTab === "Skills" && (
          <div className="space-y-6">
            <div className="grid gap-5 md:grid-cols-3">
              {technicalGroups.map((group) => (
                <div key={group.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <h3 className="font-display text-xl font-semibold text-slate-900">{group.title}</h3>
                  <ul className="mt-4 space-y-2 text-sm text-slate-600">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 rounded-full bg-white/45" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Link href="/skills" className="inline-flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white">
              Explore technical skills <span aria-hidden="true">↗</span>
            </Link>
          </div>
        )}

        {activeTab === "Education" && (
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-3xl font-semibold text-slate-900">Education</h3>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-600">
                Technical training across radar, electronic attack, waveforms, and signals intelligence.
              </p>
            </div>
            <div className="space-y-3">
              {trainingItems.map((item) => (
                <div key={item} className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                  {item}
                </div>
              ))}
            </div>
            <Link href="/education" className="inline-flex items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-white">
              View education <span aria-hidden="true">↗</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
