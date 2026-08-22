import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import StatusReadout from "@/components/StatusReadout";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Education and certifications for Benjamin Shimer, including a B.S. in Electrical Engineering Technology from Old Dominion University and Air Force signals intelligence certifications.",
  alternates: { canonical: "/education" },
};

const SCHOOLS = [
  {
    institution: "Old Dominion University",
    program: "B.S., Electrical Engineering Technology",
    timeframe: "Expected May 2028",
  },
  {
    institution: "Community College of the Air Force",
    program: "Intelligence Studies & Technology",
    timeframe: "",
  },
];

const CERTIFICATIONS = [
  "SIGE-3813",
  "SIGE-3812",
  "SIGE-3811",
  "SIGE-3810",
  "SIGE-2810",
  "MATH-1030",
  "Apprentice Electronic Signals Intelligence Analysis Course",
];

export default function EducationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Academic Background"
        title="Education"
        description="Formal education and technical certifications underpinning Benjamin's intelligence and engineering work."
      />

      <section className="mx-auto max-w-3xl px-6 pb-16 pt-8">
        <div className="grid gap-5 sm:grid-cols-2">
          {SCHOOLS.map((school) => (
            <div
              key={school.institution}
              className="rounded-xl border border-white/[0.07] bg-navy-900/60 p-6 transition-colors duration-300 hover:border-signal-500/30"
            >
              <h3 className="font-display text-lg font-semibold text-fog-100">
                {school.institution}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fog-300">{school.program}</p>
              {school.timeframe ? (
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-signal-400">
                  {school.timeframe}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-24 sm:pb-32" aria-labelledby="certifications-heading">
        <StatusReadout label="Certifications" />
        <h2 id="certifications-heading" className="sr-only">
          Certifications
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {CERTIFICATIONS.map((cert) => (
            <li
              key={cert}
              className="flex items-center gap-3 rounded-lg border border-white/[0.07] bg-navy-900/50 px-4 py-3.5 text-sm text-fog-200"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
              {cert}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
