"use client";

import dynamic from "next/dynamic";

const BadgeScene = dynamic(() => import("./BadgeScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0" aria-hidden="true" />,
});

export default function BadgeMount() {
  return <div className="absolute inset-0 z-[4] hidden h-full w-full pointer-events-auto md:block"><BadgeScene /></div>;
}
