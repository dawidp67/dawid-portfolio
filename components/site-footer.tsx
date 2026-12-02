// Site footer: Resume (when a real file exists), GitHub, Email.
// Last changed: 2026-12-01

import { CONTACT_EMAIL, GITHUB_URL } from "@/content/site";
import { resumeHref } from "@/lib/content";

export function SiteFooter() {
  const resume = resumeHref();
  const links = [
    ...(resume ? [{ label: "Resume", href: resume }] : []),
    { label: "GitHub", href: GITHUB_URL },
    { label: "Email", href: `mailto:${CONTACT_EMAIL}` },
  ];
  return (
    <footer className="mx-auto max-w-6xl px-4 sm:px-8">
      <div className="flex flex-col gap-4 border-t py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
        <span className="text-label font-mono text-muted-foreground uppercase">Dawid Pankiewicz</span>
        <ul className="flex gap-6">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
