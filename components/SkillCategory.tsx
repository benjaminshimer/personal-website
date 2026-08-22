type SkillCategoryProps = {
  title: string;
  skills: string[];
  details?: { label: string; value: string }[];
  index: number;
};

export default function SkillCategory({ title, skills, details, index }: SkillCategoryProps) {
  return (
    <div
      className="animate-fade-up rounded-xl border border-white/[0.07] bg-navy-900/60 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-signal-500/30 hover:bg-navy-900 sm:p-7"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <h3 className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-signal-400">
        {title}
      </h3>

      {details ? (
        <div className="mt-5 space-y-3">
          {details.map((detail) => (
            <div key={detail.label} className="rounded-lg border border-white/[0.06] bg-navy-800/50 p-3.5">
              <div className="text-sm font-medium text-fog-100">{detail.label}</div>
              <div className="mt-1 text-sm text-fog-400">{detail.value}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-5 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-white/[0.08] bg-navy-800/80 px-3 py-1.5 text-sm text-fog-300 transition-colors duration-200 hover:border-signal-400/40 hover:text-fog-100"
            >
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
