import type { Metadata } from "next";
import { DM_Mono, Syne } from "next/font/google";
import BootStatus from "@/components/site/BootStatus";
import CommandPalette from "@/components/site/CommandPalette";
import "./globals.css";
import { site } from "@/lib/site-content";

const syne = Syne({ variable: "--font-syne", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap" });
const dmMono = DM_Mono({ variable: "--font-dm-mono", subsets: ["latin"], weight: ["300", "400", "500"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.canonicalUrl),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: site.canonicalUrl, title: site.title, description: site.description, siteName: site.name },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

const personJsonLd = { "@context": "https://schema.org", "@type": "Person", name: site.name, url: site.canonicalUrl, jobTitle: "Technical Intelligence Analyst", sameAs: [site.linkedin] };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${syne.variable} ${dmMono.variable}`}><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} /><BootStatus /><CommandPalette />{children}</body></html>;
}
