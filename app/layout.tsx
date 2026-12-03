// Root layout: self-hosted Funnel Display (headings), Funnel Sans (body) and Instrument Serif italic (margin notes), the
// floating header, footer, structured data for search engines, motion settings, Vercel Web Analytics (page views; no cookies) and Microsoft Clarity
// (heatmaps and recordings, once NEXT_PUBLIC_CLARITY_ID is set).
// Last changed: 2026-12-03

import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { Clarity } from "@/components/clarity";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { visibleConcepts } from "@/lib/content";
import { CONTACT_EMAIL, GITHUB_URL, PRICE_FROM } from "@/content/site";
import { SiteFooter } from "@/components/site-footer";
import { MotionProvider } from "@/components/fx";
import type { NavLink } from "@/components/site-header";

const display = localFont({
  src: "./fonts/funnel-display.woff2",
  variable: "--font-funnel-display",
});

const sans = localFont({
  src: "./fonts/funnel-sans.woff2",
  variable: "--font-funnel-sans",
});

const note = localFont({
  src: "./fonts/instrument-serif-italic.woff2",
  style: "italic",
  variable: "--font-note-face",
});

export const metadata: Metadata = {
  title: { default: "Dawid Pankiewicz · iOS apps and websites", template: "%s · Dawid Pankiewicz" },
  description:
    "High school developer in Des Plaines, Illinois, near Chicago. I build iPhone apps, and websites for local businesses from $450.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://dawidapps.dev"),
};

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://dawidapps.dev";

/** Structured data for search engines: who Dawid is and the website service he offers. Facts only. */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE}/#dawid`,
      name: "Dawid Pankiewicz",
      url: SITE,
      email: `mailto:${CONTACT_EMAIL}`,
      jobTitle: "iOS and web developer",
      address: { "@type": "PostalAddress", addressLocality: "Des Plaines", addressRegion: "IL", addressCountry: "US" },
      sameAs: [GITHUB_URL],
      knowsAbout: ["iOS development", "Swift", "Web development", "Next.js"],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE}/#websites`,
      name: "Dawid Pankiewicz · Websites for local businesses",
      url: `${SITE}/contact`,
      provider: { "@id": `${SITE}/#dawid` },
      areaServed: { "@type": "City", name: "Chicago metropolitan area" },
      priceRange: `From $${PRICE_FROM}`,
      email: CONTACT_EMAIL,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const nav: NavLink[] = [
    { label: "Work", href: "/work" },
    ...(visibleConcepts().length > 0 ? [{ label: "Websites", href: "/websites" }] : []),
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${note.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <MotionProvider>
          <SiteHeader nav={nav} />
          <main>{children}</main>
          <SiteFooter nav={nav} />
        </MotionProvider>
        <Analytics />
        <Clarity />
      </body>
    </html>
  );
}
