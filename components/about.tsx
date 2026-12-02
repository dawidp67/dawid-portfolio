// The #about section: short About paragraphs, then the timeline as a vertical list by period.
// Last changed: 2026-12-02

import { ABOUT, TIMELINE } from "@/content/site";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-16 px-4 pb-20 sm:px-8 sm:pb-28">
      <h2 className="mb-2 font-mono text-label uppercase text-muted-foreground">About</h2>
      <div className="grid gap-12 border-t border-foreground pt-8 md:grid-cols-2">
        <div className="reveal space-y-6">
          {ABOUT.map(([heading, body]) => (
            <div key={heading}>
              <h3 className="text-lg font-medium">{heading}</h3>
              <p className="mt-1 max-w-prose text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
        <ol className="reveal space-y-8 border-l border-border pl-6">
          {TIMELINE.map((entry) => (
            <li key={entry.period} className="relative">
              <span aria-hidden className="absolute -left-[1.6rem] top-2 size-2 bg-foreground" />
              <h3 className="font-mono text-label uppercase text-faint">{entry.period}</h3>
              <ul className="mt-3 space-y-2">
                {entry.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
