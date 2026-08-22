import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects coming soon.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Work in Progress"
        title="Projects"
        description="Projects coming soon."
      />
    </>
  );
}
