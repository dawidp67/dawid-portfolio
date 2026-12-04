// Scrolls to the element named in the URL hash after a page arrives, e.g. /contact#inquiry from another
// page's button. Next.js can keep the previous page's scroll position on those links.
// Last changed: 2026-12-04
"use client";

import { useEffect } from "react";

export function HashScroll() {
  useEffect(() => {
    // Next.js writes the new URL (with its hash) just after this page mounts, so read it a moment later.
    const timer = window.setTimeout(() => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id) document.getElementById(id)?.scrollIntoView({ block: "start" });
    }, 60);
    return () => window.clearTimeout(timer);
  }, []);
  return null;
}
