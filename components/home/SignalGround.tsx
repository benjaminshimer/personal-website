"use client";

import { useEffect, useState } from "react";

type AircraftPosition = { x: number; y: number; angle: number };
const INITIAL_POSITION: AircraftPosition = { x: 650, y: 92, angle: 0 };

function getAircraftPosition(seconds: number): AircraftPosition {
  const x = 540 + Math.cos(seconds * 0.18) * 250;
  const y = 94 + Math.sin(seconds * 0.34) * 38 + Math.sin(seconds * 0.13) * 12;
  const velocityX = -Math.sin(seconds * 0.18) * 250 * 0.18;
  const velocityY = Math.cos(seconds * 0.34) * 38 * 0.34 + Math.cos(seconds * 0.13) * 12 * 0.13;
  return { x, y, angle: Math.atan2(velocityY, velocityX) * (180 / Math.PI) };
}

function createSignalPath(position: AircraftPosition) {
  const startX = 128;
  const startY = 151;
  const endX = position.x - 30;
  const endY = position.y + 5;
  const distance = Math.hypot(endX - startX, endY - startY);
  const segments = Math.max(8, Math.round(distance / 22));
  const cycles = 2 + distance / 115;
  const amplitude = Math.min(12, 5 + distance / 90);
  const directionX = (endX - startX) / distance;
  const directionY = (endY - startY) / distance;
  const normalX = -directionY;
  const normalY = directionX;
  return Array.from({ length: segments + 1 }, (_, index) => {
    const progress = index / segments;
    const wave = Math.sin(progress * Math.PI * 2 * cycles) * amplitude;
    const x = startX + (endX - startX) * progress + normalX * wave;
    const y = startY + (endY - startY) * progress + normalY * wave;
    return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
}

export default function SignalGround() {
  const [aircraft, setAircraft] = useState(INITIAL_POSITION);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;
    let frame = 0;
    const animate = (timestamp: number) => {
      setAircraft(getAircraftPosition(timestamp / 1000));
      frame = window.requestAnimationFrame(animate);
    };
    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const signalPath = createSignalPath(aircraft);
  const radarAngle = Math.atan2(aircraft.y + 5 - 202, aircraft.x - 105) * (180 / Math.PI) + 90;

  return (
    <section aria-label="Radar tracking demonstration" className="relative z-10 -mt-20 overflow-hidden px-6 py-0 md:-mt-28 md:px-[120px] md:py-4">
      <div className="mx-auto w-full max-w-[1450px]">
        <div className="relative h-[205px] -translate-y-6 sm:h-[235px] md:-translate-y-10">
          <svg viewBox="0 0 1000 260" className="absolute inset-0 h-full w-full" role="img" aria-labelledby="ground-scene-title ground-scene-description">
            <title id="ground-scene-title">Radar tracking a small aircraft</title>
            <desc id="ground-scene-description">Pixel-art radar smoothly follows a small aircraft with a sine-wave signal that grows and shrinks with distance.</desc>
            <line x1="0" y1="202" x2="1000" y2="202" stroke="rgba(255,255,255,.24)" />
            <line x1="0" y1="203" x2="1000" y2="203" stroke="rgba(255,255,255,.06)" strokeDasharray="2 14" />
            <g transform="translate(105 202)" shapeRendering="crispEdges">
              <path d="M-22 0 H22 M-14 -6 H14 M-3 -10 V-17" fill="none" stroke="rgba(255,255,255,.82)" strokeWidth="5" />
              <g transform={`translate(0 -17) rotate(${radarAngle}) translate(0 17)`}>
                <path d="M-30 -45 Q0 -14 30 -45" fill="none" stroke="rgba(255,255,255,.88)" strokeWidth="6" strokeLinecap="square" />
                <path d="M0 -17 V-58" fill="none" stroke="rgba(255,255,255,.60)" strokeWidth="4" />
                <rect x="-7" y="-64" width="14" height="7" fill="#8f4038" />
              </g>
            </g>
            <text x="105" y="232" textAnchor="middle" fontFamily="monospace" fontSize="10" fill="rgba(255,255,255,.5)">RADAR</text>
            <path d={signalPath} fill="none" stroke="rgba(143,64,56,.20)" strokeWidth="10" />
            <path className="ground-signal" d={signalPath} fill="none" stroke="#8f4038" strokeWidth="3" strokeDasharray="10 9" />
            <g transform={`translate(${aircraft.x} ${aircraft.y}) rotate(${aircraft.angle})`} shapeRendering="crispEdges">
              <path d="M-32 5 H-13 V-1 H4 V-6 H12 V-2 H32 V4 H12 V8 H4 V13 H-5 V7 H-32 Z" fill="rgba(255,255,255,.90)" />
              <path d="M-13 5 V-12 H-5 V5 M4 4 V15 H12 V4" fill="rgba(255,255,255,.66)" />
              <rect x="-38" y="2" width="7" height="5" fill="#8f4038" />
            </g>
            <text x={aircraft.x} y={aircraft.y - 33} textAnchor="middle" fontFamily="monospace" fontSize="10" fill="rgba(255,255,255,.5)">AIRCRAFT</text>
          </svg>
        </div>
      </div>
    </section>
  );
}
