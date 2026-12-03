// Website work shown on /websites: client sites first, then concept redesigns.
// Rang Productions copy is taken from the site's own handover guide (rang-productions-web MASTER.md).
// Last changed: 2026-12-03

import type { Concept } from "./types";

export const concepts: Concept[] = [
  {
    id: "rang",
    kind: "client",
    business: "Rang Productions",
    label: "Photo, video and livestream studio in the Chicago suburbs.",
    status: "Launching soon at rangproductions.com",
    liveUrl: "TODO: https://rangproductions.com once the new site is switched on",
    before: {
      desktop: "/concepts/rang-before-desktop.webp",
      phone: "/concepts/rang-before-phone.webp",
    },
    after: {
      desktop: "/concepts/rang-after-desktop.webp",
      phone: "/concepts/rang-after-phone.webp",
    },
    built: [
      "A portfolio that updates itself: each folder in one Google Drive folder becomes a gallery, synced every five minutes.",
      "Photos open in a full-screen viewer at full resolution, byte for byte as they were uploaded.",
      "An inquiry form that saves every request to a private dashboard and emails it, with spam protection.",
      "Client reviews with star ratings that only go live once they're approved.",
      "A password-protected dashboard for galleries, covers, packages, reviews and inquiries.",
    ],
    notes: [],
    approved: true,
  },
  {
    id: "ivaska",
    kind: "concept",
    business: "Ivaska Builders",
    label: "Concept redesign. Not commissioned by Ivaska Builders.",
    status: "Concept",
    liveUrl: "https://new-ivaska-web.vercel.app",
    before: {
      desktop: "/concepts/ivaska-before-desktop.webp",
      phone: "/concepts/ivaska-before-phone.webp",
    },
    after: {
      desktop: "/concepts/ivaska-after-desktop.webp",
      phone: "/concepts/ivaska-after-phone.webp",
    },
    built: [],
    notes: ["TODO: 2–3 sentences on what changed, from Dawid"],
    approved: false, // TODO: confirm with Ken Ivaska
  },
];
