"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const clocks = [
  { label: "EASTERN", timeZone: "America/New_York", flag: "/us.svg", flagAlt: "United States flag" },
  { label: "ZULU", timeZone: "UTC", flag: "/gb.svg", flagAlt: "United Kingdom flag" },
  { label: "MOSCOW", timeZone: "Europe/Moscow", flag: "/ru.svg", flagAlt: "Russia flag" },
  { label: "BEIJING", timeZone: "Asia/Shanghai", flag: "/cn.svg", flagAlt: "China flag" },
] as const;

function formatTime(date: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23" }).format(date);
}

function formatDate(date: Date, timeZone: string) {
  return new Intl.DateTimeFormat("en-GB", { timeZone, day: "2-digit", month: "short", year: "numeric" }).format(date).toUpperCase();
}

export default function WorldClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const initialTimer = window.setTimeout(() => setNow(new Date()), 0);
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(timer);
    };
  }, []);

  return (
    <section aria-labelledby="world-time-title" className="relative z-10 mx-auto w-full max-w-[1450px] px-4 py-6 sm:px-8 md:py-8 md:px-12 lg:px-20">
      <div className="rounded-[18px] border border-white/10 bg-black/25 p-3 backdrop-blur-xl sm:p-4 md:p-5">
        <h2 id="world-time-title" className="mb-3 font-mono text-[9px] tracking-[0.18em] text-white/35 sm:mb-4">WORLD TIME // 24H</h2>
        <div className="grid grid-cols-2 divide-x divide-y divide-white/10 overflow-hidden rounded-xl border border-white/[0.08] bg-black/25 md:grid-cols-4 md:divide-y-0">
          {clocks.map((clock) => {
            const time = now ? formatTime(now, clock.timeZone) : "--:--:--";
            const date = now ? formatDate(now, clock.timeZone) : "-- --- ----";
            return (
              <div key={clock.label} className="relative min-w-0 p-3 first:border-l-0 sm:p-4 md:p-5">
                <Image src={clock.flag} width={30} height={20} alt={clock.flagAlt} className="absolute right-3 top-3 h-4 w-6 object-cover sm:right-4 sm:top-4 sm:h-5 sm:w-[30px]" />
                <div className="font-mono text-[8px] tracking-[0.16em] text-white/35 sm:text-[9px]">{clock.label}</div>
                <time 
                  dateTime={now?.toISOString()} 
                  aria-label={`${clock.label} time: ${time}`} 
                  className="mt-2 block whitespace-nowrap font-mono text-[clamp(14px,2.5vw,28px)] font-medium tracking-[0.06em] text-[#8f4038] [text-shadow:0_0_8px_rgba(143,64,56,0.22)]" 
                  style={{ fontVariantNumeric: "tabular-nums" }}
                >
                  {time}
                </time>
                <div className="mt-1 font-mono text-[7px] tracking-[0.1em] text-white/25 sm:text-[8px]">{date}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
