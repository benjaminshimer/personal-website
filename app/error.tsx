"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <main className="flex min-h-screen items-center justify-center bg-[#080909] px-6 text-white"><div className="w-full max-w-[520px] rounded-[24px] border border-white/10 bg-white/[0.04] p-6 text-center backdrop-blur-xl md:p-8"><div className="font-mono text-[10px] tracking-[0.16em] text-white/[0.30]">PAGE ERROR</div><h1 className="mt-4 text-3xl font-bold tracking-[-0.03em]">Something went wrong.</h1><p className="mx-auto mt-4 max-w-md text-[13px] leading-[1.75] text-white/[0.45]">The page encountered an unexpected error. Try loading it again.</p><button type="button" onClick={reset} className="mt-6 rounded-xl border border-white bg-white px-[18px] py-[10px] text-[13px] font-semibold text-black">Try Again</button></div></main>;
}
