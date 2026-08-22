import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Writing",
  description: "Writing and analysis will be added here periodically.",
  alternates: { canonical: "/writing" },
};

const ARTICLES: Array<{
  title: string;
  date: string;
  description: string;
  slug: string;
  category: string;
  publication?: string;
  linkedinUrl?: string;
}> = [];

export default function WritingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Analysis & Notes"
        title="Writing"
        description="Writing will be added here periodically."
      />

      <section className="mx-auto max-w-4xl px-6 pb-24 pt-8 sm:pb-32">
        {ARTICLES.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.07] bg-navy-900/60 p-8 text-center text-fog-300">
            <p className="text-base text-fog-200">Writing will be added here periodically.</p>
          </div>
        ) : (
          <div className="grid gap-5">
            {ARTICLES.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
