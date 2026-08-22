"use client";

import { useEffect, useRef } from "react";

export default function ReferenceBackground() {
  const topLeft = useRef<HTMLDivElement>(null);
  const topRight = useRef<HTMLDivElement>(null);
  const bottomLeft = useRef<HTMLDivElement>(null);
  const bottomRight = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const handlePointerMove = (event: PointerEvent) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      const transforms = [[x * 32, y * 35], [x * 56, y * 30], [x * 92, y * 16], [x * 98, y * -10]];
      [topLeft, topRight, bottomLeft, bottomRight].forEach((light, index) => {
        if (!light.current) return;
        const [tx, ty] = transforms[index];
        light.current.style.transform = `translate(${tx}px, ${ty}px)`;
      });
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [bottomLeft, bottomRight, topLeft, topRight]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0">
        <div ref={topLeft} className="absolute left-10 top-10 h-40 w-40 rounded-full bg-white opacity-30 blur-[90px] transition-transform duration-[1200ms] ease-out md:h-56 md:w-56" />
        <div ref={topRight} className="absolute right-10 top-10 h-40 w-40 rounded-full bg-zinc-300 opacity-25 blur-[100px] transition-transform duration-[1200ms] ease-out md:h-56 md:w-56" />
        <div ref={bottomLeft} className="absolute bottom-10 left-10 h-44 w-44 rounded-full bg-zinc-400 opacity-30 blur-[110px] transition-transform duration-[1200ms] ease-out md:h-60 md:w-60" />
        <div ref={bottomRight} className="absolute bottom-10 right-10 h-40 w-40 rounded-full bg-white opacity-20 blur-[100px] transition-transform duration-[1200ms] ease-out md:h-56 md:w-56" />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)] bg-[size:26px_26px]" />
    </div>
  );
}
