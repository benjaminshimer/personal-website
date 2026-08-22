import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Projects",
  description: "Technical projects will be added here as they are completed.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Selected Work"
        title="Projects"
        description="Technical projects will be added here as they are completed."
      />

      <section className="mx-auto max-w-3xl px-6 pb-24 pt-8 sm:pb-32">
        <div className="rounded-2xl border border-white/[0.07] bg-navy-900/60 p-8 text-center text-fog-300">
          <p className="text-base text-fog-200">Technical projects will be added here as they are completed.</p>
        </div>
      </section>
    </>
  );
}
