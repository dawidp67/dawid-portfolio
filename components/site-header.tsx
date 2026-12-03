// Floating frosted header (after the Studio site): a glass pill that tightens once you scroll. The current
// page's link carries a pill highlight that glides between links. Under md it becomes a menu button.
// The layout passes the links, so Websites only appears when there is website work to show.
// Last changed: 2026-12-03
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { Slide } from "@/components/ui-bits";

export type NavLink = { label: string; href: string };

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

export function SiteHeader({ nav }: { nav: NavLink[] }) {
  const path = usePathname();
  // The menu remembers the page it was opened on, so it closes by itself after navigating.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const setOpen = (v: boolean) => setOpenOn(v ? path : null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4">
      <div
        className={`glass mx-auto flex items-center justify-between rounded-full text-[#f3efe6] transition-[max-width,padding] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
          scrolled ? "max-w-3xl py-1.5 pl-5 pr-1.5" : "max-w-6xl py-2 pl-6 pr-2"
        }`}
      >
        <Link href="/" className={`rounded-full font-display text-[0.95rem] font-medium tracking-tight ${focus}`}>
          Dawid Pankiewicz
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1 text-sm">
            {nav.map((n) => {
              const active = isActive(path, n.href);
              return (
                <li key={n.href} className="relative">
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <Link
                    href={n.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative block rounded-full px-4 py-2 ${active ? "text-white" : "text-white/70 hover:text-white"} ${focus}`}
                  >
                    <Slide>{n.label}</Slide>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <Link
          href="/contact"
          className={`hidden rounded-full bg-[#f3efe6] px-4 py-2 text-sm font-medium text-[#14120f] transition-colors hover:bg-[#f2c879] md:inline-flex ${focus}`}
        >
          <Slide>Get a website</Slide>
        </Link>
        <button
          type="button"
          className={`grid size-10 place-items-center rounded-full md:hidden ${focus}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            className="glass mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl text-[#f3efe6] md:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="p-2">
              {[...nav, { label: "Get a website", href: "/contact" }].map((n, i) => (
                <motion.li
                  key={n.href + n.label}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <Link
                    href={n.href}
                    aria-current={isActive(path, n.href) ? "page" : undefined}
                    className={`block rounded-2xl px-4 py-3 font-display text-2xl ${isActive(path, n.href) ? "bg-white/10" : ""} ${focus}`}
                  >
                    {n.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
