import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SkillCategory from "@/components/SkillCategory";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Skills across intelligence analysis, RF and technical analysis, and language proficiency for Benjamin Shimer.",
  alternates: { canonical: "/skills" },
};

const SKILL_CATEGORIES = [
  {
    title: "Intelligence",
    skills: [
      "Scientific & Technical Intelligence",
      "ELINT",
      "SIGINT",
      "OPIR",
      "Multi-INT Integration",
      "Threat Assessment",
      "Intelligence Reporting",
      "Structured Analytic Techniques",
    ],
  },
  {
    title: "RF & Technical Analysis",
    skills: [
      "Radar Theory",
      "Radar Signal Analysis",
      "Signal Parameter Extraction",
      "Digital Signal Processing",
      "Specific Emitter Identification",
      "Electronic Warfare",
      "Electronic Order of Battle",
    ],
  },
  {
    title: "Technical Tools",
    skills: [
      "Microsoft Office",
      "Excel",
      "PowerPoint",
      "Word",
      "EWIRDB",
      "WRANGLER",
      "CED",
      "MIST",
      "MARTES",
      "Willow",
      "Flexible Flyer",
    ],
  },
  {
    title: "Languages",
    skills: ["English", "German", "Russian"],
    details: [
      { label: "English", value: "Native or bilingual proficiency" },
      { label: "German", value: "Intermediate / limited working proficiency" },
      { label: "Russian", value: "Elementary proficiency" },
    ],
  },
];

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Capabilities"
        title="Skills"
        description="A practical foundation in intelligence analysis, technical assessment, and signal-focused problem solving."
      />

      <section className="mx-auto max-w-4xl px-6 pb-24 pt-8 sm:pb-32">
        <div className="grid gap-5 sm:grid-cols-2">
          {SKILL_CATEGORIES.map((category, index) => (
            <div key={category.title} className={category.title === "Languages" ? "sm:col-span-2" : ""}>
              <SkillCategory
                title={category.title}
                skills={category.skills}
                details={category.details}
                index={index}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
