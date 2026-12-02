// Before/after image slider: a native range input over two stacked images, clip-path driven by --pos.
// Last changed: 2026-12-01
"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";

type Props = { before: string; after: string; alt: string; width: number; height: number; className?: string };

export function BeforeAfter({ before, after, alt, width, height, className = "" }: Props) {
  const [pos, setPos] = useState(50);
  return (
    <div
      className={`relative overflow-hidden border border-foreground has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-foreground ${className}`}
      style={{ "--pos": `${pos}%`, aspectRatio: `${width} / ${height}` } as CSSProperties}
    >
      <Image src={after} alt={`${alt}, after`} width={width} height={height} className="absolute inset-0 size-full object-cover" />
      <Image
        src={before}
        alt={`${alt}, before`}
        width={width}
        height={height}
        className="absolute inset-0 size-full object-cover"
        style={{ clipPath: "inset(0 calc(100% - var(--pos)) 0 0)" }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white mix-blend-difference" style={{ left: "var(--pos)" }} />
      <span className="pointer-events-none absolute left-2 top-2 bg-black px-2 py-1 font-mono text-label uppercase text-white">Before</span>
      <span className="pointer-events-none absolute right-2 top-2 bg-black px-2 py-1 font-mono text-label uppercase text-white">After</span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={`Drag to compare before and after: ${alt}`}
        className="absolute inset-0 size-full cursor-ew-resize opacity-0 [touch-action:pan-y]"
      />
    </div>
  );
}
