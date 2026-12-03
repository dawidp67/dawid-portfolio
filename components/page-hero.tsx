// The opening block of an inner page: eyebrow, a heading whose words rise in, and an optional intro line.
// Last changed: 2026-12-03

import type { ReactNode } from "react";
import { RevealText } from "@/components/fx";
import { Section } from "@/components/ui-bits";

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <Section tone="dark" overlap={false}>
      <div className="shell pb-24 pt-36 sm:pb-32 sm:pt-44">
        <p className="eyebrow">{eyebrow}</p>
        <RevealText as="h1" className="mt-6 max-w-5xl text-hero font-medium">
          {title}
        </RevealText>
        {intro && <p className="mt-8 max-w-2xl text-lead text-muted-foreground">{intro}</p>}
        {children}
      </div>
    </Section>
  );
}
