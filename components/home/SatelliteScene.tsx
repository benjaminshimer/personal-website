"use client";

import { useEffect, useState } from "react";

type MissilePosition = { x: number; y: number; angle: number };
const INITIAL_POSITION: MissilePosition = { x: 540, y: 195, angle: 0 };

function getMissilePosition(seconds: number): MissilePosition {
  const phase = seconds * 0.16;
  const x = 540 + 300 * Math.sin(phase);
  const y = 410 - 215 * Math.abs(Math.cos(phase));
  const velocityX = 300 * Math.cos(phase) * 0.16;
  const velocityY = 215 * Math.sign(Math.cos(phase)) * Math.sin(phase) * 0.16;
  return { x, y, angle: Math.atan2(velocityY, velocityX) * (180 / Math.PI) };
}

function createSignalPath(position: MissilePosition) {
  const startX = 500;
  const startY = 62;
  const endX = position.x - 26;
  const endY = position.y;
  const distance = Math.max(Math.hypot(endX - startX, endY - startY), 1);
  const segments = Math.max(10, Math.round(distance / 24));
  const cycles = 2 + distance / 130;
  const amplitude = Math.min(11, 5 + distance / 105);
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

export default function SatelliteScene() {
  const [missile, setMissile] = useState(INITIAL_POSITION);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const animate = (timestamp: number) => {
      setMissile(getMissilePosition(timestamp / 1000));
      frame = window.requestAnimationFrame(animate);
    };
    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const signalPath = createSignalPath(missile);

  return (
    <section aria-label="Satellite tracking demonstration" className="relative z-10 overflow-hidden px-6 pb-12 pt-4 md:px-[120px] md:pb-20 md:pt-8">
      <div className="mx-auto w-full max-w-[1450px]">
        <div className="relative h-[430px] sm:h-[470px]">
          <svg viewBox="0 0 1000 500" className="absolute inset-0 h-full w-full" role="img" aria-labelledby="satellite-scene-title satellite-scene-description">
            <title id="satellite-scene-title">Satellite tracking a flying missile</title>
            <desc id="satellite-scene-description">A pixel-art satellite sends a sine-wave signal toward a missile moving smoothly along a rainbow-shaped flight path.</desc>
            <path d="M220 410 Q540 -20 860 410" fill="none" stroke="rgba(255,255,255,.10)" strokeWidth="1" strokeDasharray="3 12" />
            <path d={signalPath} fill="none" stroke="rgba(143,64,56,.18)" strokeWidth="10" />
            <path d={signalPath} fill="none" stroke="#8f4038" strokeWidth="3" strokeDasharray="9 9" className="ground-signal" />
            <g transform="translate(500 38)" shapeRendering="crispEdges">
              <rect x="-38" y="-10" width="26" height="20" fill="rgba(255,255,255,.72)" stroke="rgba(255,255,255,.90)" strokeWidth="3" />
              <rect x="12" y="-10" width="26" height="20" fill="rgba(255,255,255,.72)" stroke="rgba(255,255,255,.90)" strokeWidth="3" />
              <rect x="-8" y="-12" width="16" height="24" fill="rgba(255,255,255,.90)" />
              <path d="M0 -12 V-34 M-13 -34 H13 M0 12 V27" stroke="rgba(255,255,255,.70)" strokeWidth="3" />
              <rect x="-4" y="-39" width="8" height="7" fill="#8f4038" />
              <circle cx="0" cy="0" r="5" fill="#8f4038" />
            </g>
            <text x="500" y="91" textAnchor="middle" fontFamily="monospace" fontSize="10" fill="rgba(255,255,255,.5)">SATELLITE</text>
            <g transform={`translate(${missile.x} ${missile.y}) rotate(${missile.angle})`} shapeRendering="crispEdges">
              <path d="M-30 0 H22 L35 5 L22 10 H-30 L-42 5 Z" fill="rgba(255,255,255,.90)" />
              <path d="M-8 0 L-18 -16 H-6 L5 0 M-8 10 L-18 24 H-6 L5 10" fill="rgba(255,255,255,.65)" />
              <rect x="-43" y="2" width="8" height="6" fill="#8f4038" />
            </g>
            <text x={missile.x} y={missile.y - 28} textAnchor="middle" fontFamily="monospace" fontSize="10" fill="rgba(255,255,255,.5)">MISSILE</text>
          </svg>
        </div>
      </div>
    </section>
  );
}
