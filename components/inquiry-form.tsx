// Website inquiry form. Without JavaScript it is a plain POST to Formspree; with JavaScript it
// submits once via fetch, disables Send while sending, and keeps the typed text if sending fails.
// Last changed: 2026-12-03
"use client";

import { useRef, useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-2 block w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-base placeholder:text-faint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const label = "block text-sm font-medium";

export function InquiryForm({ action, email }: { action: string; email: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const sending = useRef(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    sending.current = true;
    setStatus("sending");
    try {
      const res = await fetch(action, {
        method: "POST",
        body: new FormData(e.currentTarget),
        headers: { Accept: "application/json" },
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  if (status === "sent") {
    // TODO: confirm reply time with Dawid
    return (
      <p role="status" className="text-lead">
        Thanks, I&apos;ll get back to you within a couple of days.
      </p>
    );
  }

  return (
    <form action={action} method="POST" onSubmit={onSubmit} className="space-y-5">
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
      {status === "error" && (
        <p role="alert" className="text-destructive">
          That didn&apos;t send. Try again, or email me at{" "}
          <a href={`mailto:${email}`} className="underline underline-offset-4">
            {email}
          </a>
          .
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="btn btn-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
