import type { Metadata } from "next";
import ACHWorkbench from "@/components/projects/ACHWorkbench";
import InteriorPageShell from "@/components/site/InteriorPageShell";
import ProjectHeader from "@/components/projects/ProjectHeader";

export const metadata: Metadata = {
  title: "Analysis of Competing Hypotheses (ACH) Workbench | Benjamin H. Shimer",
  description: "Interactive structured analytic framework for evaluating competing hypotheses, assessing evidence, and managing analytical confidence.",
  alternates: { canonical: "/projects/ach-workbench" },
};

export default function ACHWorkbenchPage() {
  const tags = ["INTELLIGENCE ANALYSIS", "DECISION SUPPORT", "ANALYTICS"] as const;

  return (
    <InteriorPageShell>
      <ProjectHeader
        eyebrow="PROJECT // 03"
        title="Analysis of Competing Hypotheses (ACH) Workbench"
        description="Structured evidence evaluation framework demonstrating analytical rigor, hypothesis comparison, assumptions management, and confidence assessment using fictional training scenarios."
        tags={tags}
      />
      <section className="px-6 pb-28 md:px-[60px] md:pl-[120px] md:pb-36">
        <div className="w-full max-w-[1320px]">
          <ACHWorkbench />
          <div className="mt-16 font-mono text-[10px] tracking-[0.12em] text-white/25 uppercase">
            DESIGNED + BUILT BY BENJAMIN H. SHIMER
          </div>
        </div>
      </section>
    </InteriorPageShell>
  );
}
