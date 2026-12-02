// Site header: name plus anchor links; collapses to a menu button under sm.
// Client component only for the menu (Escape/link click close it). The layout passes the links,
// so the Websites link is only there when that section is visible. Last changed: 2026-12-02

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export type NavLink = { label: string; href: string };

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";
const linkCls = `text-muted-foreground underline-offset-4 hover:text-foreground hover:underline ${focus}`;

export function SiteHeader({ nav }: { nav: NavLink[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="mx-auto max-w-6xl px-4 sm:px-8">
      <div className="flex items-center justify-between border-b py-5 text-sm">
        <Link href="/" className={`font-medium ${focus}`}>
          Dawid Pankiewicz
        </Link>
        <ul className="hidden gap-8 sm:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} className={linkCls}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className={`-m-2 p-2 sm:hidden ${focus}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>
      {open && (
        <ul id="mobile-menu" className="flex flex-col border-b sm:hidden">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} onClick={() => setOpen(false)} className={`block py-3 ${linkCls}`}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
