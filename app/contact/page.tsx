// /contact: the website offer (exact prices and what's included) beside the inquiry form, or an email
// link (plus GitHub) until the Formspree ID is set.
// Last changed: 2026-12-03

import type { Metadata } from "next";
import { Check } from "lucide-react";
import { CARE_PLAN_MONTHLY, CONTACT_EMAIL, GITHUB_URL, INCLUDED, PRICE_FROM } from "@/content/site";
import { formspreeAction, isTodo, visible } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/ui-bits";
import { InquiryForm } from "@/components/inquiry-form";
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

          <div className="rounded-[2rem] border bg-card p-6 sm:p-10">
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
    </>
  );
}
