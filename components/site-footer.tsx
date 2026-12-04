// Site footer: a closing call to action, then page links, Resume (once a real file exists), GitHub and Email, a Privacy link, and a line saying
// Clarity is used (when it is on).
// The call to action jumps straight to the inquiry form. It slides up over the last section like the rest of the page.
// Last changed: 2026-12-04

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_EMAIL, GITHUB_URL, PRICE_FROM } from "@/content/site";
import { resumeHref } from "@/lib/content";
import { Section, Slide } from "@/components/ui-bits";
import { CLARITY_ID } from "@/components/clarity";
import type { NavLink } from "@/components/site-header";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export function SiteFooter({ nav }: { nav: NavLink[] }) {
  const resume = resumeHref();
  const elsewhere = [
    ...(resume ? [{ label: "Resume", href: resume }] : []),
    { label: "GitHub", href: GITHUB_URL },
    { label: "Email", href: `mailto:${CONTACT_EMAIL}` },
  ];
  return (
    <Section tone="dark" exit={false}>
      <footer className="shell pb-10 pt-20 sm:pt-28">
        <div className="flex flex-col gap-8 border-b pb-16 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Websites from ${PRICE_FROM}</p>
            <p className="mt-4 max-w-2xl font-display text-[clamp(2.2rem,1rem+4.5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.03em]">
              Need a website for your business?
            </p>
          </div>
          <Link href="/contact#inquiry-form" className={`btn btn-primary shrink-0 ${focus}`}>
            <Slide>Tell me about it</Slide>
          </Link>
        </div>
        <div className="grid gap-10 py-12 sm:grid-cols-3">
          <div>
            <p className="font-display text-lg font-medium">Dawid Pankiewicz</p>
            <p className="mt-2 text-sm text-muted-foreground">iOS apps and websites. Chicago area.</p>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow">Pages</p>
            <ul className="mt-4 space-y-2">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className={`rounded text-muted-foreground hover:text-foreground ${focus}`}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="eyebrow">Elsewhere</p>
            <ul className="mt-4 space-y-2">
              {elsewhere.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className={`inline-flex items-center gap-1 rounded text-muted-foreground hover:text-foreground ${focus}`}>
                    {l.label} <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="text-sm text-faint">
          {CONTACT_EMAIL} ·{" "}
          <Link href="/privacy" className={`rounded underline underline-offset-4 hover:text-foreground ${focus}`}>
            Privacy
          </Link>
        </p>
        {CLARITY_ID && (
          <p className="mt-3 max-w-2xl text-sm text-faint">
            This site uses Microsoft Clarity to see how visitors use it (clicks and scrolling). Form entries aren&apos;t recorded.
          </p>
        )}
      </footer>
    </Section>
  );
}
