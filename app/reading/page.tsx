import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Reading",
  description: "Reading notes and recommendations will be added here as they are developed.",
  alternates: { canonical: "/reading" },
};

const READING_SECTIONS = [
  {
    title: "Currently Reading",
    items: ["Details will be added here as reading evolves."],
  },
  {
    title: "Recently Read",
    items: ["Details will be added here as reading evolves."],
  },
  {
    title: "Recommended",
    items: ["Details will be added here as reading evolves."],
  },
];

export default function ReadingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Curiosity"
        title="Reading"
        description="A small record of ongoing learning and recommendations." 
      />

      <section className="mx-auto max-w-4xl px-6 pb-24 pt-8 sm:pb-32">
        <div className="grid gap-5 md:grid-cols-3">
          {READING_SECTIONS.map((section) => (
            <div key={section.title} className="rounded-2xl border border-white/[0.07] bg-navy-900/60 p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.22em] text-signal-400">
                {section.title}
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-fog-300">
                {section.items.map((item) => (
                  <li key={item} className="rounded-lg border border-white/[0.05] bg-navy-800/40 px-3 py-2">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
