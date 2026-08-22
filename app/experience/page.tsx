import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import TimelineCard from "@/components/TimelineCard";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience of Benjamin Shimer spanning OPIR intelligence analysis at Altamira Technologies and scientific & technical intelligence analysis in the United States Air Force.",
  alternates: { canonical: "/experience" },
};

const EXPERIENCE = [
  {
    organization: "Altamira Technologies",
    role: "Persistent Infrared Intelligence Analyst",
    dateRange: "May 2026 – Present",
    responsibilities: [
      "OPIR analysis in support of national missile warning and defense missions",
      "Missile launch characterization from overhead persistent infrared data",
      "Continuous monitoring of space activity for indications and warning",
      "Strategic-level threat analysis supporting senior decision-makers",
      "Database modernization to improve analytic tooling and data integrity",
      "Production of formal intelligence reporting for national security customers",
    ],
  },
  {
    organization: "United States Air Force",
    role: "Scientific & Technical Intelligence Analyst",
    dateRange: "October 2023 – May 2026",
    responsibilities: [
      "Electronic signals intelligence (ELINT) collection and analysis",
      "Radar analysis supporting foreign weapon systems characterization",
      "Emitter identification across complex electromagnetic environments",
      "Signal parameter analysis to support technical intelligence conclusions",
      "Technical reporting for national and tactical intelligence consumers",
      "Mentoring of junior analysts on tradecraft and technical methodology",
    ],
  },
];

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Career History"
        title="Experience"
      />

      <section className="mx-auto max-w-3xl px-6 pb-24 pt-8 sm:pb-32">
        <div className="flex flex-col gap-10">
          {EXPERIENCE.map((role, index) => (
            <TimelineCard
              key={role.organization}
              organization={role.organization}
              role={role.role}
              dateRange={role.dateRange}
              responsibilities={role.responsibilities}
              index={index}
              isLast={index === EXPERIENCE.length - 1}
            />
          ))}
        </div>
      </section>
    </>
  );
}
