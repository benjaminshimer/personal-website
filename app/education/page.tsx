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
    program: "Intelligence Studies & Technology (coursework pursued; not completed)",
    timeframe: "2023 – 2025",
  },
];

const CERTIFICATIONS = [
  {
    name: "SIGE-3813 — Electronic Attack",
    issuingOrganization: "National Cryptologic University (NSA/CSS)",
    date: "February 2026",
  },
  {
    name: "SIGE-3812 — Scheduled Waveforms & Missile Guidance",
    issuingOrganization: "National Cryptologic University (NSA/CSS)",
    date: "February 2026",
  },
  {
    name: "SIGE-3811 — Doppler Radar & Corridor Analysis",
    issuingOrganization: "National Cryptologic University (NSA/CSS)",
    date: "February 2026",
  },
  {
    name: "SIGE-3801 — Intermediate Technical ELINT Analysis",
    issuingOrganization: "National Cryptologic University (NSA/CSS)",
    date: "December 2025",
  },
  {
    name: "SIGE-2810 — Introduction to Radar Theory",
    issuingOrganization: "National Cryptologic University (NSA/CSS)",
    date: "October 2024",
  },
  {
    name: "MATH-1030 — Mathematics for SIGINT",
    issuingOrganization: "National Cryptologic University (NSA/CSS)",
    date: "September 2024",
  },
  {
    name: "Apprentice Electronic Signals Intelligence Analysis Course",
    issuingOrganization: "Department of the Air Force",
    date: "May 2024",
  },
];

export default function EducationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Academic Background"
        title="Education"
        description="Formal education and technical certifications providing the foundation for my intelligence and engineering work."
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
        <ul className="mt-6 grid gap-3">
          {CERTIFICATIONS.map((cert) => (
            <li
              key={cert.name}
              className="rounded-lg border border-white/[0.07] bg-navy-900/50 p-4 text-sm text-fog-200"
            >
              <div className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <div className="min-w-0">
                  <p className="font-medium text-fog-100">{cert.name}</p>
                  <p className="mt-1 text-fog-400">{cert.issuingOrganization}</p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-signal-400">
                    {cert.date}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
