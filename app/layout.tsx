// Root layout: self-hosted Funnel Display (headings), Funnel Sans (body) and Instrument Serif italic (margin notes), the
// floating header, footer, motion settings, Vercel Web Analytics (page views; no cookies) and Microsoft Clarity
// (heatmaps and recordings, once NEXT_PUBLIC_CLARITY_ID is set).
// Last changed: 2026-12-03

import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { Clarity } from "@/components/clarity";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { visibleConcepts } from "@/lib/content";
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
    "High school developer in the Chicago area. I build iPhone apps and websites for small businesses.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://dawidapps.dev"),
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
