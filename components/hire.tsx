// The #contact section: "Need a website?", the exact price line, what's included, then the inquiry form.
// Last changed: 2026-12-02

import { CARE_PLAN_MONTHLY, CONTACT_EMAIL, INCLUDED, PRICE_FROM } from "@/content/site";
import { formspreeAction, isTodo, visible } from "@/lib/content";
import { InquiryForm } from "@/components/inquiry-form";
import { Todo } from "@/components/todo";

export function Hire() {
  const action = formspreeAction(process.env.NEXT_PUBLIC_FORMSPREE_ID);
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-16 px-4 pb-20 sm:px-8 sm:pb-28">
      <h2 className="mb-2 font-mono text-label uppercase text-muted-foreground">Contact</h2>
      <div className="grid gap-12 border-t border-foreground pt-8 md:grid-cols-2">
        <div className="reveal">
          <p className="text-title font-medium font-display">Need a website?</p>
          <p className="mt-4 text-lead">
            Websites from ${PRICE_FROM}. Care plan ${CARE_PLAN_MONTHLY}/month.
          </p>
          <ul className="mt-6 space-y-2 text-muted-foreground">
            {visible(INCLUDED, (i) => i).map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden className="text-faint">
                  —
                </span>
                {isTodo(item) ? <Todo>{item}</Todo> : item}
              </li>
            ))}
          </ul>
        </div>
        {action ? (
          <InquiryForm action={action} email={CONTACT_EMAIL} />
        ) : (
          <div>
            <p className="text-lead">
              Email me at{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
            <p className="mt-4">
              <Todo>TODO: set NEXT_PUBLIC_FORMSPREE_ID to show the inquiry form</Todo>
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
