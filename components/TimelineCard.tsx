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
      <div
        aria-hidden="true"
        className={`absolute left-[7px] top-2 w-px bg-gradient-to-b from-white/60 via-white/15 to-transparent sm:left-[11px] ${
          isLast ? "h-10" : "h-full"
        }`}
      />
      <span
        aria-hidden="true"
        className="absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 border-white/60 bg-[#080808] sm:h-[23px] sm:w-[23px]"
      >
        <span className="h-[5px] w-[5px] rounded-full bg-white/70 sm:h-2 sm:w-2" />
      </span>

      <article
        className="animate-fade-up rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8"
        style={{ animationDelay: `${index * 90}ms` }}
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h3 className="font-display text-xl font-semibold text-white">{role}</h3>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">
            {dateRange}
          </span>
        </div>
        <p className="mt-1 text-sm font-medium text-white/50">{organization}</p>

        <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
          {responsibilities.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-white/55">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white/50" />
              {item}
            </li>
          ))}
        </ul>
      </article>
    </div>
  );
}
