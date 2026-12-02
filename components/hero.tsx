// Home hero: two-tone oversized headline, one-line intro, two calls to action.
// Last changed: 2026-12-02

import { ArrowRight } from "lucide-react";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-28">
      <h1 className="hero-in text-hero max-w-5xl font-medium">
        I&apos;m Dawid. <span className="text-faint">I build iPhone apps and websites.</span>
      </h1>
      <div className="hero-in-late mt-10 flex flex-col gap-8 border-t pt-6 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-lead text-muted-foreground">High school developer, Chicago area.</p>
        <div className="flex flex-wrap items-center gap-6">
          <a
            href="#work"
            className={`inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground hover:bg-primary/85 ${focus}`}
          >
            See my work <ArrowRight className="size-4" aria-hidden />
          </a>
          <a
            href="#contact"
            className={`text-sm font-medium underline decoration-foreground/30 underline-offset-[6px] hover:decoration-foreground ${focus}`}
          >
            Get a website
          </a>
        </div>
      </div>
    </section>
  );
}
