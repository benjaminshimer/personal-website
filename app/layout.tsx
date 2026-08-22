import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const siteUrl = "https://www.benjaminshimer.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Benjamin Shimer | Technical Intelligence Analyst",
    template: "%s | Benjamin Shimer",
  },
  description:
    "Technical Intelligence Analyst specializing in OPIR, ELINT, SIGINT, radar analysis, missile intelligence, and scientific & technical intelligence supporting national security.",
  keywords: [
    "Benjamin Shimer",
    "Technical Intelligence Analyst",
    "OPIR",
    "ELINT",
    "SIGINT",
    "Radar Analysis",
    "Missile Intelligence",
    "Scientific and Technical Intelligence",
    "National Air and Space Intelligence Center",
  ],
  authors: [{ name: "Benjamin Shimer" }],
  creator: "Benjamin Shimer",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Benjamin Shimer",
    title: "Benjamin Shimer | Technical Intelligence Analyst",
    description:
      "Technical Intelligence Analyst specializing in OPIR, ELINT, SIGINT, radar analysis, missile intelligence, and scientific & technical intelligence supporting national security.",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Benjamin Shimer — Technical Intelligence Analyst",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Benjamin Shimer | Technical Intelligence Analyst",
    description:
      "Technical Intelligence Analyst specializing in OPIR, ELINT, SIGINT, radar analysis, missile intelligence, and scientific & technical intelligence supporting national security.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Benjamin Shimer",
  jobTitle: "Technical Intelligence Analyst",
  url: siteUrl,
  email: "mailto:benjaminhshimer@gmail.com",
  sameAs: ["https://www.linkedin.com/in/benjaminshimer/"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dayton",
    addressRegion: "OH",
    addressCountry: "US",
  },
  knowsAbout: [
    "OPIR",
    "ELINT",
    "SIGINT",
    "Radar Analysis",
    "Missile Intelligence",
    "Space Intelligence",
    "Electronic Warfare",
    "Signal Processing",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable}`}>
      <body className="flex min-h-screen flex-col bg-navy-950 font-body text-fog-100 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-signal-500 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
