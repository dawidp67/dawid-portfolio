// /brief: the project brief Dawid sends to a client after they say yes. Not linked in the menu or the
// sitemap, and hidden from search engines. Answers go to Formspree like the contact form.
// Last changed: 2026-12-04

import type { Metadata } from "next";
import { CONTACT_EMAIL } from "@/content/site";
import { formspreeAction } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { Section } from "@/components/ui-bits";
import { BriefForm } from "@/components/brief-form";

export const metadata: Metadata = {
  title: "Project brief",
  description: "Tell me what you want your website to look like and say.",
  robots: { index: false, follow: false },
};

export default function BriefPage() {
  const action = formspreeAction(process.env.NEXT_PUBLIC_FORMSPREE_ID);
  return (
    <>
      <PageHero
        eyebrow="Project brief"
        title="Your website, your way."
        intro="About 10 minutes. Your colors, the feel you want, and what the site should say. Skip anything you're unsure about; we'll figure it out together."
      />
      <Section tone="cream">
        <div className="shell section-pad">
          <div className="mx-auto max-w-3xl rounded-[2rem] border bg-card p-6 sm:p-10">
            {action ? (
              <BriefForm action={action} email={CONTACT_EMAIL} />
            ) : (
              <p className="text-lead">
                Email your answers to{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4">{CONTACT_EMAIL}</a>.
              </p>
            )}
          </div>
        </div>
      </Section>
    </>
  );
}
