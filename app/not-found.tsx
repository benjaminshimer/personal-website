import Link from "next/link";
import InteriorPageShell from "@/components/site/InteriorPageShell";

export default function NotFound() {
  return <InteriorPageShell><section className="flex min-h-[80vh] items-center px-6 pt-28 md:px-[60px] md:pl-[120px]"><div className="w-full max-w-[700px]"><div className="font-mono text-[10px] tracking-[0.18em] text-white/[0.30]">404 / NOT FOUND</div><h1 className="mt-4 text-[clamp(36px,5vw,58px)] font-extrabold leading-[1.04] tracking-[-0.035em]">Page not found.</h1><p className="mt-5 max-w-xl text-[14px] leading-[1.8] text-white/[0.48]">The requested page does not exist or is no longer part of this portfolio.</p><Link href="/" className="mt-7 inline-flex rounded-xl border border-white bg-white px-[18px] py-[10px] text-[13px] font-semibold text-black">Return Home</Link></div></section></InteriorPageShell>;
}
