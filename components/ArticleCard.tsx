type Article = {
  title: string;
  date: string;
  description: string;
  slug: string;
  category: string;
  publication?: string;
  linkedinUrl?: string;
};

type ArticleCardProps = {
  article: Article;
};

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="rounded-2xl border border-white/[0.07] bg-navy-900/60 p-6 transition-colors duration-200 hover:border-signal-500/25">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-signal-400">{article.category}</p>
          <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-fog-100">{article.title}</h3>
        </div>
        <time className="font-mono text-[10px] uppercase tracking-[0.18em] text-fog-500">{article.date}</time>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-fog-300">{article.description}</p>

      <div className="mt-5 flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.16em] text-fog-500">
        {article.publication ? <span>{article.publication}</span> : null}
        {article.linkedinUrl ? <span>LinkedIn</span> : null}
      </div>
    </article>
  );
}
