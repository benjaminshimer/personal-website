import StatusReadout from "@/components/StatusReadout";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <div className="mx-auto max-w-3xl px-6 pb-4 pt-16 text-center sm:pt-20">
      <StatusReadout label={eyebrow} className="justify-center" />
      <h1 className="mt-5 text-balance font-display text-4xl font-semibold tracking-tight text-fog-100 sm:text-5xl">
        {title}
      </h1>
      {description ? (
        <p className="mx-auto mt-4 max-w-xl text-balance text-base leading-relaxed text-fog-400">
          {description}
        </p>
      ) : null}
      <div className="signal-rule mx-auto mt-10 max-w-xs" />
    </div>
  );
}
