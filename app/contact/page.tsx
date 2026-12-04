// /contact: the website offer (exact prices and what's included) beside the inquiry form, or an email
// link (plus GitHub) until the Formspree ID is set; then the three steps from first message to a live site, and common questions.
// Last changed: 2026-12-04

import type { Metadata } from "next";
import { Check, Plus } from "lucide-react";
import { CARE_PLAN_MONTHLY, CONTACT_EMAIL, GITHUB_URL, FAQ, INCLUDED, PRICE_FROM, PROCESS } from "@/content/site";
import { formspreeAction, isTodo, visible } from "@/lib/content";
import { FadeIn, RevealText } from "@/components/fx";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/ui-bits";
import { InquiryForm } from "@/components/inquiry-form";
import { HashScroll } from "@/components/hash-scroll";
import { Todo } from "@/components/todo";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get a website for your business. Websites from $${PRICE_FROM}, care plan $${CARE_PLAN_MONTHLY}/month.`,
};

const link = "underline decoration-gold underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export default function ContactPage() {
  const action = formspreeAction(process.env.NEXT_PUBLIC_FORMSPREE_ID);
  return (
    <>
      <HashScroll />
      <PageHero eyebrow="Contact" title="Need a website?" intro="Tell me about your business and what you need. I'll write back with what I'd build and what it costs." />

      <Section tone="cream" id="inquiry">
        <div className="shell section-pad grid items-start gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="eyebrow">Pricing</p>
            <p className="mt-5 font-display text-[clamp(2.6rem,1.4rem+4vw,4.5rem)] font-medium leading-none tracking-[-0.03em]">
              ${PRICE_FROM}
              <span className="ml-3 text-lg font-normal tracking-normal text-muted-foreground">and up</span>
            </p>
            <p className="mt-4 text-lg">Care plan ${CARE_PLAN_MONTHLY}/month.</p>
            <ul className="mt-10 space-y-4 border-t pt-8">
              {visible(INCLUDED, (i) => i).map((item) => (
                <li key={item} className="flex gap-3 text-lg">
                  <Check className="mt-1.5 size-4 shrink-0 text-gold" aria-hidden />
                  {isTodo(item) ? <Todo>{item}</Todo> : item}
                </li>
              ))}
            </ul>
          </div>

          <div id="inquiry-form" className="scroll-mt-44 rounded-[2rem] border bg-card p-6 sm:p-10">
            {action ? (
              <InquiryForm action={action} email={CONTACT_EMAIL} />
            ) : (
              <>
                <p className="text-lead">
                  Email me at{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className={link}>
                    {CONTACT_EMAIL}
                  </a>
                </p>
                <p className="mt-4">
                  <Todo>TODO: set NEXT_PUBLIC_FORMSPREE_ID to show the inquiry form</Todo>
                </p>
                <p className="mt-6 text-muted-foreground">
                  Code:{" "}
                  <a href={GITHUB_URL} target="_blank" rel="noopener" className={link}>
                    github.com/dawidp67
                  </a>
                </p>
              </>
            )}
          </div>
        </div>
      </Section>

      <Section tone="dark">
        <div className="shell section-pad">
          <RevealText className="text-[clamp(2.2rem,1.2rem+3.6vw,4rem)] font-medium leading-[1.04] tracking-[-0.03em]">
            How it works.
          </RevealText>
          <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
            {PROCESS.map(([title, body], i) => (
              <li key={title} className="border-t pt-6">
                <FadeIn y={14} delay={i * 0.08}>
                  <p className="font-display text-sm font-medium tabular-nums text-gold">0{i + 1}</p>
                  <h2 className="mt-4 text-2xl font-medium tracking-[-0.02em]">{title}</h2>
                  <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{body}</p>
                </FadeIn>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="cream">
        <div className="shell section-pad grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <RevealText className="text-[clamp(2.2rem,1.2rem+3.6vw,4rem)] font-medium leading-[1.04] tracking-[-0.03em]">
            Questions.
          </RevealText>
          <div className="border-t">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded py-6 text-xl font-medium tracking-[-0.01em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                  {q}
                  <Plus className="size-5 shrink-0 text-gold transition-transform duration-300 group-open:rotate-45" aria-hidden />
                </summary>
                <p className="max-w-2xl pb-6 text-lg leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
