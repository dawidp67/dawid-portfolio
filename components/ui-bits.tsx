// Server-safe building blocks: page sections that slide over each other, the rolling button label,
// scroll-lit paragraphs and a real screenshot in Apple's iPhone 17 Pro bezel. Patterns from the Studio website.
// Last changed: 2026-12-03

import Image from "next/image";
import type { ReactNode } from "react";

/**
 * A page section in one of the two tones. With `overlap`, it slides up over the previous section with
 * rounded top corners; with `exit`, its content drifts and dims as it leaves (CSS scroll timelines).
 */
export function Section({
  tone,
  id,
  className = "",
  overlap = true,
  exit = true,
  children,
}: {
  tone: "dark" | "cream";
  id?: string;
  className?: string;
  overlap?: boolean;
  exit?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`tone-${tone} relative scroll-mt-24 ${exit ? "sx" : ""} ${
        overlap
          ? "-mt-10 rounded-t-[2.25rem] shadow-[0_-30px_60px_-30px_rgba(0,0,0,0.45)] md:-mt-14 md:rounded-t-[3.25rem]"
          : ""
      } ${className}`}
    >
      <div className={exit ? "sx-drift" : undefined}>{children}</div>
      {exit && <div aria-hidden className="sx-dim pointer-events-none absolute inset-0 rounded-[inherit] bg-black" />}
    </section>
  );
}

/** Rolling label for links and buttons styled with .btn (see .slide in globals.css). */
export function Slide({ children }: { children: string }) {
  return (
    <span className="slide">
      <span>{children}</span>
      <span aria-hidden>{children}</span>
    </span>
  );
}

/**
 * A paragraph that lights up word by word as it scrolls through the screen. The full text is always in the
 * DOM at full strength for screen readers and browsers without scroll timelines.
 */
export function ScrollLit({ text, className = "" }: { text: string; className?: string }) {
  const words = text.split(" ");
  const start = 15; // % of the paragraph's pass through the screen when the first word starts
  const span = 40;
  return (
    <p className={`tr ${className}`}>
      {words.map((w, i) => {
        const a = start + (span * i) / words.length;
        const b = start + (span * (i + 1)) / words.length;
        return (
          <span key={i} className="tr-word" style={{ ["--a" as string]: `${a}%`, ["--b" as string]: `${b}%` }}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}

/**
 * A real app screenshot inside Apple's official iPhone 17 Pro bezel (from Apple Design Resources, used
 * unmodified). The bezel is 1350×2760 with a 1206×2622 transparent screen at (72, 69).
 */
export function Phone({ src, alt, className = "", priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return (
    <div className={`relative aspect-[1350/2760] [filter:drop-shadow(0_40px_45px_rgba(0,0,0,0.35))] ${className}`}>
      <div className="absolute overflow-hidden rounded-[11%/5.4%] bg-[#f7f0e6]" style={{ left: "5.333%", top: "2.5%", width: "89.333%", height: "95%" }}>
        <Image src={src} alt={alt} width={600} height={1304} priority={priority} className="absolute inset-0 size-full object-cover" />
      </div>
      <Image
        src="/bezels/iphone-17-pro-deep-blue.webp"
        alt=""
        aria-hidden
        width={675}
        height={1380}
        priority={priority}
        className="pointer-events-none absolute inset-0 size-full select-none"
      />
    </div>
  );
}

/** A website screenshot in a plain rounded frame. */
export function Screen({ src, alt, width, height, className = "" }: { src: string; alt: string; width: number; height: number; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border bg-card shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] ${className}`}>
      <Image src={src} alt={alt} width={width} height={height} className="h-auto w-full" />
    </div>
  );
}

/** Award-style badges for a project (gold outline pills). Renders nothing when there are none. */
export function Highlights({ items, className = "" }: { items?: string[]; className?: string }) {
  if (!items?.length) return null;
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((h) => (
        <li key={h} className="rounded-full border border-gold/50 px-3 py-1 text-sm font-medium text-gold">
          {h}
        </li>
      ))}
    </ul>
  );
}
