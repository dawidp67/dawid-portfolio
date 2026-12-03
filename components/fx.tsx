// Motion effects adapted from the Studio website (studio/website/src/components/Fx.tsx): words that rise
// into place, hand-drawn marks that draw themselves, italic margin notes and fade-ins. All follow the visitor's
// reduce-motion setting: <MotionProvider> stops the movement, and globals.css shows every [data-fx] element
// in place from the first paint, so nothing waits on an animation. Last changed: 2026-12-03
"use client";

import { cloneElement, isValidElement, type ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";

export const ease = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Every word rises from behind its own mask, staggered, the first time the heading scrolls into view. */
export function RevealText({
  as = "h2",
  className = "",
  children,
}: {
  as?: "h1" | "h2" | "p";
  className?: string;
  children: ReactNode;
}) {
  const Tag = motion[as];
  return (
    <Tag
      data-fx
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      transition={{ staggerChildren: 0.045 }}
    >
      {splitWords(children, "w")}
    </Tag>
  );
}

function splitWords(node: ReactNode, key: string): ReactNode {
  if (typeof node === "string") {
    return node.split(/(\s+)/).map((w, i) =>
      !w ? null : /^\s+$/.test(w) ? (
        w
      ) : (
        <span key={`${key}${i}`} className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
          <motion.span
            data-fx
            className="inline-block"
            variants={{ hidden: { transform: "translateY(110%)" }, show: { transform: "translateY(0%)" } }}
            transition={{ duration: 0.75, ease }}
          >
            {w}
          </motion.span>
        </span>
      ),
    );
  }
  if (Array.isArray(node)) return node.map((n, i) => splitWords(n, `${key}${i}-`));
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return cloneElement(node, { key }, splitWords(node.props.children, `${key}c`));
  }
  return node;
}

/* Hand-drawn marks. Each draws itself in (pathLength 0 → 1) the first time it scrolls into view. */
const SCRIBBLES = {
  underline: { vb: "0 0 300 24", d: "M4 15 C 50 7, 110 19, 165 11 S 262 5, 296 13" },
  circle: {
    vb: "0 0 200 110",
    d: "M108 10 C 52 4, 8 28, 10 58 C 12 88, 66 104, 118 100 C 172 96, 196 66, 190 40 C 184 16, 140 4, 86 14",
  },
  arrow: { vb: "0 0 120 90", d: "M8 8 C 46 4, 86 22, 100 70 M100 70 L 84 62 M100 70 L 106 52" },
} as const;

export function Scribble({
  kind,
  className = "",
  delay = 0,
  width = 3.5,
}: {
  kind: keyof typeof SCRIBBLES;
  className?: string;
  delay?: number;
  width?: number;
}) {
  const s = SCRIBBLES[kind];
  return (
    <svg
      viewBox={s.vb}
      preserveAspectRatio="none"
      fill="none"
      aria-hidden
      className={`pointer-events-none absolute overflow-visible text-gold ${className}`}
    >
      <motion.path
        d={s.d}
        stroke="currentColor"
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        data-fx
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ pathLength: { duration: 0.9, delay, ease: "easeInOut" }, opacity: { duration: 0.01, delay } }}
      />
    </svg>
  );
}

/** A margin note in italic serif. Decorative: the same fact is always in the real text nearby. */
export function HandNote({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.span
      aria-hidden
      data-fx
      className={`pointer-events-none absolute whitespace-nowrap font-note text-[1.4rem] italic leading-none text-gold ${className}`}
      initial={{ opacity: 0, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay, ease }}
    >
      {children}
    </motion.span>
  );
}

/** Fade and rise in once, when scrolled into view. */
export function FadeIn({ children, delay = 0, y = 22, className = "" }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  return (
    <motion.div
      data-fx
      className={className}
      initial={{ opacity: 0, transform: `translateY(${y}px)` }}
      whileInView={{ opacity: 1, transform: "translateY(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease }}
    >
      {children}
    </motion.div>
  );
}
