// Website concept redesigns shown on the site.
// Last changed: 2026-12-01

import type { Concept } from "./types";

export const concepts: Concept[] = [
  {
    id: "ivaska",
    business: "Ivaska Builders",
    label: "Concept redesign. Not commissioned by Ivaska Builders.",
    liveUrl: "https://new-ivaska-web.vercel.app",
    before: {
      desktop: "/concepts/ivaska-before-desktop.webp",
      phone: "/concepts/ivaska-before-phone.webp",
    },
    after: {
      desktop: "/concepts/ivaska-after-desktop.webp",
      phone: "/concepts/ivaska-after-phone.webp",
    },
    notes: ["TODO: 2–3 sentences on what changed, from Dawid"],
    approved: false, // TODO: confirm with Ken Ivaska
  },
];
