import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import SkillCategory from "@/components/SkillCategory";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Technical skills of Benjamin Shimer across intelligence disciplines, analytic tools, and languages, including radar theory, electronic warfare, and signal processing.",
  alternates: { canonical: "/skills" },
};

const SKILL_CATEGORIES = [
  {
    title: "Intelligence Disciplines",
    skills: [
      "Technical Analysis",
      "Radar Theory",
      "Electronic Warfare",
      "Missile Intelligence",
      "Space Intelligence",
      "Threat Assessment",
      "Signal Processing",
      "Technical Intelligence Reporting",
    ],
  },
  {
    title: "Tools",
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
  },
];

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Capabilities"
        title="Skills"
        description="Core intelligence disciplines, analytic tools, and languages developed across military and defense-industry roles."
      />

      <section className="mx-auto max-w-4xl px-6 pb-24 pt-8 sm:pb-32">
        <div className="grid gap-5 sm:grid-cols-2">
          {SKILL_CATEGORIES.map((category, index) => (
            <div key={category.title} className={category.title === "Languages" ? "sm:col-span-2" : ""}>
              <SkillCategory title={category.title} skills={category.skills} index={index} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
