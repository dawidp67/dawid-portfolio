// Root layout: self-hosted Funnel Display (headings) and Funnel Sans (body).
// Last changed: 2026-12-01

import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const display = localFont({
  src: "./fonts/funnel-display.woff2",
  variable: "--font-funnel-display",
});

const sans = localFont({
  src: "./fonts/funnel-sans.woff2",
  variable: "--font-funnel-sans",
});

export const metadata: Metadata = {
  title: "Dawid Pankiewicz",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
