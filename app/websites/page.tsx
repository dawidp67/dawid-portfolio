// /websites: client sites and concept redesigns, each with a before/after slider (phone pair under md,
// desktop pair from md), what was built, and a link once the new site is live. Unapproved concepts and
// TODO strings only appear in development. Pricing lives on /contact.
// Last changed: 2026-12-03

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { CARE_PLAN_MONTHLY, PRICE_FROM } from "@/content/site";
import { isTodo, visible, visibleConcepts } from "@/lib/content";
import { FadeIn, HandNote, RevealText } from "@/components/fx";
import { PageHero } from "@/components/page-hero";
import { Section, Slide } from "@/components/ui-bits";
import { BeforeAfter } from "@/components/before-after";
import { Todo } from "@/components/todo";

export const metadata: Metadata = {
  title: "Websites",
  description: `Websites Dawid Pankiewicz has built for local businesses in the Chicago area. Websites from $${PRICE_FROM}.`,
};

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export default function WebsitesPage() {
  const sites = visibleConcepts();
  if (sites.length === 0) notFound();

  return (
    <>
      <PageHero
        eyebrow="Websites"
        title="Websites for local businesses."
        intro={`Designed for phones first, set up on your domain and live. Websites from $${PRICE_FROM}. Care plan $${CARE_PLAN_MONTHLY}/month.`}
      >
        <Link href="/contact" className={`btn btn-primary mt-10 ${focus}`}>
          <Slide>Get a website</Slide>
        </Link>
      </PageHero>

      {sites.map((c, i) => {
        const notes = visible(c.notes, (n) => n);
        return (
          <Section key={c.id} tone={i % 2 ? "dark" : "cream"} id={c.id}>
            <article className="shell section-pad">
              <div className="flex flex-wrap items-center gap-3">
                <p className="eyebrow">{c.kind === "client" ? "Client site" : "Concept"} · {c.status}</p>
                {!c.approved && (
                  <span className="rounded-full bg-yellow-300 px-2 py-0.5 text-xs font-medium text-black">Not approved by the business yet</span>
                )}
              </div>
              <RevealText className="mt-4 text-[clamp(2.4rem,1.2rem+4vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.03em]">
                {c.business}
              </RevealText>
              <p className="mt-4 max-w-2xl text-lead text-muted-foreground">{c.label}</p>

              <FadeIn className="relative mt-14">
                <BeforeAfter
                  className="mx-auto max-w-xs md:hidden"
                  before={c.before.phone}
                  after={c.after.phone}
                  alt={c.business}
                  width={375}
                  height={812}
                />
                <BeforeAfter
                  className="hidden shadow-[0_40px_80px_-40px_rgba(0,0,0,0.5)] md:block"
                  before={c.before.desktop}
                  after={c.after.desktop}
                  alt={c.business}
                  width={1280}
                  height={800}
                />
                {i === 0 && (
                  <HandNote className="-top-10 right-6 hidden rotate-2 md:block" delay={0.4}>
                    drag to compare
                  </HandNote>
                )}
              </FadeIn>

              <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.02em]">{c.kind === "client" ? "What I built" : "What changed"}</h3>
                  {isTodo(c.liveUrl) ? (
                    <p className="mt-4"><Todo>{c.liveUrl}</Todo></p>
                  ) : (
                    <a href={c.liveUrl} target="_blank" rel="noopener" className={`btn btn-quiet mt-6 ${focus}`}>
                      <Slide>{c.kind === "client" ? "Visit the site" : "See the full concept"}</Slide> <ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  )}
                </div>
                <ul className="space-y-4">
                  {c.built.map((b) => (
                    <li key={b} className="flex gap-3 text-lg">
                      <Check className="mt-1.5 size-4 shrink-0 text-gold" aria-hidden />
                      {b}
                    </li>
                  ))}
                  {notes.map((n) => (
                    <li key={n} className="text-lg">
                      {isTodo(n) ? <Todo>{n}</Todo> : n}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Section>
        );
      })}
    </>
  );
}
