type TimelineCardProps = {
  organization: string;
  role: string;
  dateRange: string;
  responsibilities: string[];
  isLast?: boolean;
  index: number;
};

export default function TimelineCard({
  organization,
  role,
  dateRange,
  responsibilities,
  isLast = false,
  index,
}: TimelineCardProps) {
  return (
    <div className="relative pl-10 sm:pl-14">
      {/* Timeline spine */}
      <div
        aria-hidden="true"
        className={`absolute left-[7px] top-2 w-px bg-gradient-to-b from-signal-500/70 via-white/10 to-transparent sm:left-[11px] ${
          isLast ? "h-10" : "h-full"
        }`}
      />
      {/* Node */}
      <span
        aria-hidden="true"
        className="absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 border-signal-400 bg-navy-950 sm:h-[23px] sm:w-[23px]"
      >
        <span className="h-[5px] w-[5px] rounded-full bg-signal-400 sm:h-2 sm:w-2" />
      </span>

      <article
        className="animate-fade-up rounded-xl border border-white/[0.07] bg-navy-900/60 p-6 transition-colors duration-300 hover:border-signal-500/30 sm:p-8"
        style={{ animationDelay: `${index * 90}ms` }}
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h3 className="font-display text-xl font-semibold text-fog-100">{role}</h3>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-signal-400">
            {dateRange}
          </span>
        </div>
        <p className="mt-1 text-sm font-medium text-fog-400">{organization}</p>

        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {responsibilities.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-fog-300">
              <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-signal-400/80" />
              {item}
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}
