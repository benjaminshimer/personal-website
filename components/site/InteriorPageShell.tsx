import type { ReactNode } from "react";
import Navbar from "@/components/site/Navbar";
import ReferenceBackground from "@/components/site/ReferenceBackground";
import SiteFooter from "@/components/site/SiteFooter";

type InteriorPageShellProps = { children: ReactNode };

export default function InteriorPageShell({ children }: InteriorPageShellProps) {
  return <main className="site-root"><ReferenceBackground /><div className="relative z-[2]"><Navbar />{children}<SiteFooter /></div></main>;
}
