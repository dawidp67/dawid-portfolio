// Root layout: self-hosted Funnel Display (headings) and Funnel Sans (body), site header and footer,
// and Vercel Web Analytics (page views; no cookies). Last changed: 2026-12-03

import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { visibleConcepts } from "@/lib/content";
import { SiteFooter } from "@/components/site-footer";

const display = localFont({
  src: "./fonts/funnel-display.woff2",
  variable: "--font-funnel-display",
});

const sans = localFont({
  src: "./fonts/funnel-sans.woff2",
  variable: "--font-funnel-sans",
});

export const metadata: Metadata = {
  title: "Dawid Pankiewicz · iOS apps and websites",
  description:
    "High school developer in the Chicago area. I build iPhone apps and websites for small businesses.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://dawidapps.dev"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <SiteHeader
          nav={[
            { label: "Work", href: "/#work" },
            ...(visibleConcepts().length > 0 ? [{ label: "Websites", href: "/#websites" }] : []),
            { label: "About", href: "/#about" },
            { label: "Contact", href: "/#contact" },
          ]}
        />
        <main>{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
