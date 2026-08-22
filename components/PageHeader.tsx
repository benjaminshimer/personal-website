import StatusReadout from "@/components/StatusReadout";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <div className="page-shell pb-4 pt-32 text-center sm:pt-36">
      <StatusReadout label={eyebrow} className="justify-center" />
      <h1 className="mt-5 text-balance font-display text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl">
        {title}
      </h1>
      {description ? (
        <p className="mx-auto mt-4 max-w-xl text-balance text-base leading-relaxed text-white/55">
          {description}
        </p>
      ) : null}
      <div className="signal-rule mx-auto mt-10 max-w-xs" />
    </div>
  );
}
