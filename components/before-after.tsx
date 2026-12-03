// Before/after image slider: a native range input over two stacked images, clip-path driven by --pos.
// Last changed: 2026-12-03
"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";

type Props = { before: string; after: string; alt: string; width: number; height: number; className?: string };

export function BeforeAfter({ before, after, alt, width, height, className = "" }: Props) {
  const [pos, setPos] = useState(50);
  return (
    <div
      className={`relative overflow-hidden rounded-xl border has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring ${className}`}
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
      <div aria-hidden className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)]" style={{ left: "var(--pos)" }}>
        <span className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-sm text-black shadow-lg">
          ⟷
        </span>
      </div>
      <span className="glass pointer-events-none absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-medium text-white">Before</span>
      <span className="glass pointer-events-none absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-medium text-white">After</span>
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
