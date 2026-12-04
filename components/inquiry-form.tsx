// Website inquiry form. Without JavaScript it is a plain POST to Formspree; with JavaScript it submits
// once via fetch, disables Send while sending, and keeps the typed text if sending fails. On success the
// form fades out, the card eases to its new height, and a drawn check and a thank-you (with the sender's
// first name) fade in, as on the Studio site's notify form. Clarity never records what is typed (data-clarity-mask).
// AutoHeight is shared with the project brief form.
// Last changed: 2026-12-04
"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { ease } from "@/components/fx";
import { Slide } from "@/components/ui-bits";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-2 block w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-base placeholder:text-faint transition-colors focus-visible:border-foreground/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const label = "block text-sm font-medium";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

/** Animates its own height to fit whatever is inside, so swapping content never jumps. The padding (cancelled
 * by the negative margin) keeps focus outlines inside the clipped area. */
export function AutoHeight({ children }: { children: React.ReactNode }) {
  const inner = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | "auto">("auto");
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = inner.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <motion.div
      className="-m-3 overflow-hidden"
      initial={false}
      animate={{ height }}
      transition={{ duration: reduce ? 0 : 0.55, ease }}
    >
      <div ref={inner} className="p-3">
        {children}
      </div>
    </motion.div>
  );
}

export function InquiryForm({ action, email }: { action: string; email: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [firstName, setFirstName] = useState("");
  const sending = useRef(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    sending.current = true;
    setStatus("sending");
    const data = new FormData(e.currentTarget);
    setFirstName(String(data.get("name") ?? "").trim().split(/\s+/)[0] ?? "");
    try {
      const res = await fetch(action, { method: "POST", body: data, headers: { Accept: "application/json" } });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  return (
    <AutoHeight>
      <AnimatePresence mode="wait" initial={false}>
        {status === "sent" ? (
          <motion.div
            key="sent"
            role="status"
            className="py-4"
            initial={{ opacity: 0, transform: "translateY(12px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            transition={{ duration: 0.5, ease, delay: 0.1 }}
          >
            <svg viewBox="0 0 52 52" className="size-14 text-gold" aria-hidden>
              <motion.circle
                cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="2"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, ease, delay: 0.2 }}
              />
              <motion.path
                d="M15 27 l7 7 l15 -16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease, delay: 0.7 }}
              />
            </svg>
            <p className="mt-6 font-display text-[clamp(1.8rem,1.2rem+1.6vw,2.4rem)] font-medium leading-tight tracking-[-0.02em]">
              {firstName ? `Thanks, ${firstName}.` : "Thanks."}
            </p>
            <p className="mt-3 text-lg text-muted-foreground">I got your message. I&apos;ll get back to you within a couple of days.</p>
            <Link href="/websites" className={`btn btn-quiet mt-8 ${focus}`}>
              <Slide>See my website work</Slide>
            </Link>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            action={action}
            method="POST"
            onSubmit={onSubmit}
            data-clarity-mask="true"
            className="space-y-5"
            exit={{ opacity: 0, transform: "translateY(-10px)" }}
            transition={{ duration: 0.35, ease }}
          >
            <div>
              <label htmlFor="inq-name" className={label}>Your name</label>
              <input id="inq-name" name="name" required autoComplete="name" className={field} />
            </div>
            <div>
              <label htmlFor="inq-business" className={label}>Business</label>
              <input id="inq-business" name="business" required autoComplete="organization" className={field} />
            </div>
            <div>
              <label htmlFor="inq-email" className={label}>Email</label>
              <input id="inq-email" name="email" type="email" required autoComplete="email" className={field} />
            </div>
            <div>
              <label htmlFor="inq-website" className={label}>
                Current website <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <input id="inq-website" name="website" type="url" placeholder="https://" autoComplete="url" className={field} />
            </div>
            <div>
              <label htmlFor="inq-message" className={label}>What do you need?</label>
              <textarea id="inq-message" name="message" required rows={5} className={field} />
            </div>
            <input type="hidden" name="_subject" value="New website inquiry from dawidapps.dev" />
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            <AnimatePresence initial={false}>
              {status === "error" && (
                <motion.p
                  role="alert"
                  className="text-destructive"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease }}
                >
                  That didn&apos;t send. Try again, or email me at{" "}
                  <a href={`mailto:${email}`} className="underline underline-offset-4">
                    {email}
                  </a>
                  .
                </motion.p>
              )}
            </AnimatePresence>
            <button
              type="submit"
              disabled={status === "sending"}
              className={`btn btn-primary min-w-28 justify-center disabled:opacity-70 ${focus}`}
            >
              {status === "sending" ? (
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden className="size-3.5 animate-spin rounded-full border-2 border-current border-r-transparent" />
                  Sending
                </span>
              ) : (
                <Slide>Send</Slide>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </AutoHeight>
  );
}
