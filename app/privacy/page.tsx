// /privacy: what this site collects (the inquiry form, Microsoft Clarity, Vercel Web Analytics), where it goes,
// and how to have it deleted. Plain language; keep it true to what the site actually runs.
// Last changed: 2026-12-04

import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/content/site";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/ui-bits";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What dawidapps.dev collects, where it goes, and how to have it deleted.",
};

const UPDATED = "December 4, 2026";
const link = "underline decoration-gold underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

const sections: { h: string; body: React.ReactNode }[] = [
  {
    h: "The contact form",
    body: (
      <>
        <p>
          When you send the form, I get your name, business, email, website (if you add it) and your message. It&apos;s sent through{" "}
          <a href="https://formspree.io/legal/privacy-policy" className={link} target="_blank" rel="noopener">Formspree</a>, which
          emails it to me and keeps a copy in my Formspree account.
        </p>
        <p>I use it only to reply to you about your website. I keep it until you ask me to delete it.</p>
        <p>If we work together, I may send you a longer project brief form. Your answers to it go the same way and are used only to build your site.</p>
      </>
    ),
  },
  {
    h: "How visitors use the site",
    body: (
      <>
        <p>
          The site uses{" "}
          <a href="https://privacy.microsoft.com/privacystatement" className={link} target="_blank" rel="noopener">Microsoft Clarity</a>{" "}
          to show me how people use it: where they click, how far they scroll, and recordings of visits. It uses cookies to tell one visit
          from the next. Anything typed into the contact form is hidden from it.
        </p>
        <p>
          It also uses{" "}
          <a href="https://vercel.com/docs/analytics/privacy-policy" className={link} target="_blank" rel="noopener">Vercel Web Analytics</a>{" "}
          to count page views. That uses no cookies.
        </p>
        <p>Your browser&apos;s tracking protection or an ad blocker will turn both off, and the site works the same.</p>
      </>
    ),
  },
  {
    h: "Hosting",
    body: (
      <p>
        The site is hosted on{" "}
        <a href="https://vercel.com/legal/privacy-policy" className={link} target="_blank" rel="noopener">Vercel</a>, which keeps
        standard server logs (such as IP addresses) to run and protect the site.
      </p>
    ),
  },
  {
    h: "What I don't do",
    body: <p>I don&apos;t sell or share your information, show ads, or add you to a mailing list.</p>,
  },
  {
    h: "Questions or deletion",
    body: (
      <p>
        Email me at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className={link}>{CONTACT_EMAIL}</a>{" "}
        and I&apos;ll delete what I have from you, or answer any question about it.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy" title="What this site collects." intro={`Short version: your message, and how people use the site. Last updated ${UPDATED}.`} />
      <Section tone="cream">
        <div className="shell section-pad">
          <div className="max-w-3xl">
            {sections.map(({ h, body }) => (
              <section key={h} className="grid gap-4 border-b py-10 first:pt-0 last:border-0 sm:grid-cols-[13rem_1fr] sm:gap-10">
                <h2 className="eyebrow pt-1.5">{h}</h2>
                <div className="space-y-4 text-lg leading-relaxed">{body}</div>
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
