// Project brief form at /brief: what a new client wants their site to look like and say. Dawid sends the
// link after a client says yes. Colors are picked with color pickers and previewed live on a tiny mock
// site, so the client sees their choice before sending. Without JavaScript it is a plain POST to Formspree;
// with it, it sends once via fetch, joins multi-choice answers into one line, leaves out the colors unless
// the client chose "Use these colors", and keeps the answers if sending fails. Clarity masks every field.
// Last changed: 2026-12-04
"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ease } from "@/components/fx";
import { Slide } from "@/components/ui-bits";
import { AutoHeight } from "@/components/inquiry-form";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "mt-2 block w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-base placeholder:text-faint transition-colors focus-visible:border-foreground/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const label = "block text-sm font-medium";
const hint = "font-normal text-muted-foreground";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";
const chip =
  "relative inline-flex min-h-11 cursor-pointer items-center rounded-full border border-input px-4 text-sm transition-colors hover:border-foreground/40 has-[:checked]:border-foreground has-[:checked]:bg-foreground has-[:checked]:text-background has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring";

const FEEL = ["Warm and friendly", "Clean and modern", "Bold and loud", "Elegant and premium", "Rustic and handmade", "Playful and fun", "Classic and trusted", "Calm and natural"];
const PAGES = ["Home", "About", "Services", "Menu", "Prices", "Gallery", "Reviews", "Booking link", "FAQ", "Contact"];
const ACTIONS = ["Call us", "Book online", "Get directions", "Send a message", "Order online"];
const MULTI = ["feel", "pages"];

/** Accessible group of chips: checkboxes (several) or radios (one). */
function Chips({ name, options, type = "checkbox", legend, note }: { name: string; options: string[]; type?: "checkbox" | "radio"; legend: string; note?: string }) {
  return (
    <fieldset className="min-w-0">
      <legend className={label}>
        {legend} {note && <span className={hint}>{note}</span>}
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className={chip}>
            <input type={type} name={name} value={o} className="absolute size-px opacity-0" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Group({ n, title, intro, children }: { n: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0 space-y-6 border-t pt-10 first:border-0 first:pt-0">
      <legend className="block w-full">
        <span className="block">
          <span className="eyebrow">{n}</span>
          <span className="mt-3 block font-display text-[clamp(1.6rem,1.2rem+1.2vw,2.1rem)] font-medium leading-tight tracking-[-0.02em]">{title}</span>
        </span>
      </legend>
      {intro && <p className="-mt-2 text-muted-foreground">{intro}</p>}
      {children}
    </fieldset>
  );
}

function Text({ id, name, children, optional = true, ...rest }: { id: string; name: string; children: ReactNode; optional?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className={label}>
        {children} {optional && <span className={hint}>(optional)</span>}
      </label>
      <input id={id} name={name} required={!optional} className={field} {...rest} />
    </div>
  );
}

function Area({ id, name, children, note, rows = 4, placeholder }: { id: string; name: string; children: ReactNode; note?: string; rows?: number; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={id} className={label}>
        {children} {note && <span className={hint}>{note}</span>}
      </label>
      <textarea id={id} name={name} rows={rows} placeholder={placeholder} className={field} />
    </div>
  );
}

/** A tiny mock website in the chosen colors, so the client can see them together. */
function Preview({ main, second, tone }: { main: string; second: string; tone: string }) {
  const dark = tone === "Mostly dark";
  const bg = dark ? "#16140f" : "#faf8f4";
  const ink = dark ? "#f4efe6" : "#1b1814";
  return (
    <div aria-hidden className="overflow-hidden rounded-2xl border shadow-sm" style={{ background: bg, color: ink }}>
      <div className="flex items-center justify-between px-4 py-3 text-xs font-semibold" style={{ background: main, color: readableOn(main) }}>
        <span>Your business</span>
        <span className="rounded-full px-2.5 py-1" style={{ background: second, color: readableOn(second) }}>Call</span>
      </div>
      <div className="px-4 py-5">
        <p className="font-display text-xl font-medium leading-tight tracking-tight">Fresh every morning.</p>
        <p className="mt-1 text-xs opacity-70">This is roughly how your colors could work together.</p>
        <span className="mt-4 inline-block rounded-full px-3.5 py-1.5 text-xs font-semibold" style={{ background: main, color: readableOn(main) }}>
          Get directions
        </span>
        <span className="ml-2 inline-block border-b-2 text-xs font-semibold" style={{ borderColor: second }}>See the menu</span>
      </div>
    </div>
  );
}

/** Black or white text, whichever reads better on the color. */
function readableOn(hex: string): string {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.18 ? "#111111" : "#ffffff";
}

export function BriefForm({ action, email }: { action: string; email: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [firstName, setFirstName] = useState("");
  const [colorChoice, setColorChoice] = useState("");
  const [main, setMain] = useState("#1f4e79");
  const [second, setSecond] = useState("#e0a526");
  const [tone, setTone] = useState("");
  const sending = useRef(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    sending.current = true;
    setStatus("sending");
    const form = new FormData(e.currentTarget);
    const out = new FormData();
    for (const [k, v] of form) if (!MULTI.includes(k) && String(v).trim()) out.append(k, v);
    for (const k of MULTI) {
      const all = form.getAll(k).map(String);
      if (all.length) out.set(k, all.join(", "));
    }
    if (colorChoice !== "Use these colors") {
      out.delete("main_color");
      out.delete("second_color");
    }
    setFirstName(String(form.get("name") ?? "").trim().split(/\s+/)[0] ?? "");
    try {
      const res = await fetch(action, { method: "POST", body: out, headers: { Accept: "application/json" } });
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
            <p className="font-display text-[clamp(1.8rem,1.2rem+1.6vw,2.4rem)] font-medium leading-tight tracking-[-0.02em]">
              {firstName ? `Thanks, ${firstName}.` : "Thanks."}
            </p>
            <p className="mt-3 max-w-xl text-lg text-muted-foreground">
              I&apos;ve got everything. I&apos;ll read it, ask about anything that isn&apos;t clear, and show you a first look at your site
              within a few days.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            action={action}
            method="POST"
            onSubmit={onSubmit}
            data-clarity-mask="true"
            className="space-y-14"
            exit={{ opacity: 0, transform: "translateY(-10px)" }}
            transition={{ duration: 0.35, ease }}
          >
            <Group n="01" title="You and your business">
              <div className="grid gap-6 sm:grid-cols-2">
                <Text id="b-name" name="name" optional={false} autoComplete="name">Your name</Text>
                <Text id="b-business" name="business" optional={false} autoComplete="organization">Business name</Text>
                <Text id="b-email" name="email" type="email" optional={false} autoComplete="email">Email</Text>
                <Text id="b-phone" name="phone" type="tel" autoComplete="tel">Phone</Text>
              </div>
              <Area id="b-what" name="what_you_do" rows={3} placeholder="e.g. Family bakery in Des Plaines since 2009. Known for paczki and custom cakes.">
                What does your business do, and where?
              </Area>
              <div className="grid gap-6 sm:grid-cols-2">
                <Text id="b-site" name="current_website" type="url" placeholder="https://">Current website</Text>
                <Text id="b-google" name="google_profile" type="url" placeholder="https://">Google Business Profile link</Text>
              </div>
            </Group>

            <Group n="02" title="The look" intro="Your site is designed around your business, not a template. Skip anything you're unsure about.">
              <fieldset className="min-w-0">
                <legend className={label}>Colors</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Use these colors", "Match my logo", "Pick for me"].map((o) => (
                    <label key={o} className={chip}>
                      <input type="radio" name="colors" value={o} className="absolute size-px opacity-0" onChange={() => setColorChoice(o)} />
                      {o}
                    </label>
                  ))}
                </div>
              </fieldset>
              <AnimatePresence initial={false}>
                {colorChoice === "Use these colors" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35, ease }}
                    className="-m-2 overflow-hidden p-2"
                  >
                    <div className="grid items-center gap-6 sm:grid-cols-[auto_1fr]">
                      <div className="flex gap-6">
                        {[
                          ["b-main", "main_color", "Main", main, setMain],
                          ["b-second", "second_color", "Accent", second, setSecond],
                        ].map(([id, name, text, value, set]) => (
                          <label key={id as string} htmlFor={id as string} className={`${label} text-center`}>
                            <input
                              id={id as string}
                              name={name as string}
                              type="color"
                              value={value as string}
                              onChange={(e) => (set as (v: string) => void)(e.target.value)}
                              className={`mx-auto block size-16 cursor-pointer rounded-2xl border border-input bg-transparent p-1 ${focus}`}
                            />
                            <span className="mt-2 block">{text as string}</span>
                            <span className={`${hint} block font-mono text-xs uppercase`}>{value as string}</span>
                          </label>
                        ))}
                      </div>
                      <Preview main={main} second={second} tone={tone} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              <Area id="b-color-notes" name="color_notes" rows={2} placeholder="e.g. Navy and gold like our sign. No pink.">
                Anything about colors? <span className={hint}>(optional)</span>
              </Area>
              <fieldset className="min-w-0">
                <legend className={label}>Light or dark?</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["Mostly light", "Mostly dark", "A mix", "No preference"].map((o) => (
                    <label key={o} className={chip}>
                      <input type="radio" name="light_or_dark" value={o} className="absolute size-px opacity-0" onChange={() => setTone(o)} />
                      {o}
                    </label>
                  ))}
                </div>
              </fieldset>
              <Chips name="feel" legend="How should it feel?" note="(pick up to 3)" options={FEEL} />
              <Area id="b-likes" name="sites_you_like" rows={3} placeholder="Links, and what you like about each one">
                Websites you like <span className={hint}>(any kind of business)</span>
              </Area>
              <Area id="b-avoid" name="avoid" rows={2}>
                Anything you don&apos;t want? <span className={hint}>(optional)</span>
              </Area>
            </Group>

            <Group n="03" title="What it says">
              <Chips name="pages" legend="Which pages or sections?" note="(the base site is home, about, services and contact; extras are $50 each)" options={PAGES} />
              <Chips name="main_action" type="radio" legend="What should visitors do most?" options={ACTIONS} />
              <Area id="b-services" name="services_and_prices" rows={4} placeholder="One per line, with prices if you want them shown">
                Services or menu
              </Area>
              <Area id="b-hours" name="hours" rows={3} placeholder="e.g. Mon–Fri 7–3, Sat 8–2, closed Sunday">Hours</Area>
              <Area id="b-story" name="about" rows={4}>
                What should customers know about you? <span className={hint}>(your story, what makes you different)</span>
              </Area>
              <div>
                <Text id="b-photos" name="photos_link" type="url" placeholder="Google Drive, Dropbox or iCloud link">
                  Logo and photos
                </Text>
                <label className="mt-3 flex items-start gap-3 text-sm">
                  <input type="checkbox" name="photos_from_listing" value="Yes" className={`mt-0.5 size-5 accent-[var(--gold)] ${focus}`} />
                  You can use photos from my Google listing or Instagram.
                </label>
              </div>
            </Group>

            <Group n="04" title="The practical part">
              <Chips name="domain" type="radio" legend="Do you have a domain (like yourbusiness.com)?" options={["Yes", "No, help me get one", "Not sure"]} />
              <Text id="b-domain" name="domain_name">If yes, which one?</Text>
              <Chips name="plan" type="radio" legend="Hosting" options={["Care plan ($35/month, I look after it)", "Hand it over to me", "Not sure yet"]} />
              <Text id="b-date" name="needed_by" type="date">Need it by a certain date?</Text>
              <Area id="b-else" name="anything_else" rows={3}>
                Anything else? <span className={hint}>(optional)</span>
              </Area>
            </Group>

            <input type="hidden" name="_subject" value="New project brief from dawidapps.dev" />
            <input type="hidden" name="form" value="Project brief" />
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

            <div className="space-y-5 border-t pt-10">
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
                    That didn&apos;t send. Your answers are still here: try again, or email me at{" "}
                    <a href={`mailto:${email}`} className="underline underline-offset-4">{email}</a>.
                  </motion.p>
                )}
              </AnimatePresence>
              <button type="submit" disabled={status === "sending"} className={`btn btn-primary min-w-28 justify-center disabled:opacity-70 ${focus}`}>
                {status === "sending" ? (
                  <span className="inline-flex items-center gap-2">
                    <span aria-hidden className="size-3.5 animate-spin rounded-full border-2 border-current border-r-transparent" />
                    Sending
                  </span>
                ) : (
                  <Slide>Send brief</Slide>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </AutoHeight>
  );
}
