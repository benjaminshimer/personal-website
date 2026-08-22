export default function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="reference-glow reference-glow-top-left" />
      <div className="reference-glow reference-glow-top-right" />
      <div className="reference-glow reference-glow-bottom-left" />
      <div className="reference-glow reference-glow-bottom-right" />
    </div>
  );
}
