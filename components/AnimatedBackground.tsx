export default function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="grid-scan absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
      <div className="animate-drift absolute -top-40 left-1/2 h-[560px] w-[860px] -translate-x-1/2 rounded-full bg-signal-600/20 blur-[110px]" />
      <div
        className="animate-drift absolute -bottom-52 right-[8%] h-[420px] w-[420px] rounded-full bg-cyan-400/10 blur-[100px]"
        style={{ animationDelay: "-9s" }}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950 to-transparent" />
    </div>
  );
}
