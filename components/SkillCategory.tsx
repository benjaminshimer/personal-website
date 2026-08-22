import Image from "next/image";

type SkillCategoryProps = {
  title: string;
  skills: string[];
  details?: { label: string; flag?: string; alt?: string; value: string }[];
  index: number;
};

export default function SkillCategory({ title, skills, details, index }: SkillCategoryProps) {
  return (
    <div
      className="animate-fade-up rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-7"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-white/55">
        {title}
      </h3>

      {details ? (
        <div className="mt-5 space-y-3">
          {details.map((detail) => (
            <div key={detail.label} className="rounded-xl border border-white/10 bg-black/20 p-3.5">
              <div className="flex items-center gap-2.5">
                {detail.flag && detail.alt ? (
                  <Image src={detail.flag} alt={detail.alt} width={22} height={15} className="h-[15px] w-[22px] rounded-[3px] object-cover sm:h-4 sm:w-6" />
                ) : null}
                <div className="text-sm font-medium text-white">{detail.label}</div>
              </div>
              <div className="mt-1 text-sm text-white/50">{detail.value}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {skills.map((skill) => (
            <span
              key={skill}
              className="flex aspect-square min-h-[112px] max-w-[125px] items-center justify-center rounded-[24px] border border-white/10 bg-white/[0.04] p-3 text-center text-[11px] leading-tight text-white/70 backdrop-blur-xl transition duration-200 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06] hover:text-white"
            >
              {skill}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
