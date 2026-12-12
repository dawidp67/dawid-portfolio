// Receives the contact and project brief forms and emails them to Dawid through Resend. Replaces Formspree
// when RESEND_API_KEY is set. Plain-text only, so nothing a visitor types is ever rendered as HTML.
// Last changed: 2026-12-11

import { Resend } from "resend";
import { CONTACT_EMAIL } from "@/content/site";

const FROM = "Dawid Apps <forms@mail.dawidapps.dev>";
const SKIP = new Set(["_gotcha", "_subject", "form"]);
const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();
const reply = (json: boolean, ok: boolean) =>
  json
    ? Response.json({ ok }, { status: ok ? 200 : 500 })
    : new Response(
        ok
          ? "<!doctype html><meta charset=utf-8><title>Sent</title><p style=\"font:18px system-ui;margin:3rem auto;max-width:30rem\">Thanks, I got your message. <a href=\"/\">Back to the site</a></p>"
          : "<!doctype html><meta charset=utf-8><title>Not sent</title><p style=\"font:18px system-ui;margin:3rem auto;max-width:30rem\">That didn't send. Please email " + CONTACT_EMAIL + " instead.</p>",
        { status: ok ? 200 : 500, headers: { "content-type": "text/html; charset=utf-8" } },
      );

export async function POST(req: Request) {
  const json = (req.headers.get("accept") ?? "").includes("application/json");
  const data = await req.formData();
  if (String(data.get("_gotcha") ?? "")) return reply(json, true); // bot: pretend it worked

  const email = oneLine(String(data.get("email") ?? ""));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply(json, false);

  const kind = data.get("form") === "Project brief" ? "New project brief" : "New website inquiry";
  const name = oneLine(String(data.get("name") ?? ""));
  const text = [...data]
    .filter(([k, v]) => !SKIP.has(k) && typeof v === "string" && v.trim())
    .map(([k, v]) => `${k.replaceAll("_", " ")}: ${v}`)
    .join("\n\n");

  const { data: sent, error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
    from: FROM,
    to: CONTACT_EMAIL,
    replyTo: email,
    subject: name ? `${kind} from ${name}` : kind,
    text,
  });
  if (error) console.error("resend send failed", error);
  else console.log("resend sent", sent?.id);
  return reply(json, !error);
}
