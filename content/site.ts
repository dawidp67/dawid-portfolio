// Site-wide facts: contact details, prices, the steps on /contact, About text and the timeline.
// Last changed: 2026-12-04

import type { TimelineEntry } from "./types";

export const CONTACT_EMAIL = "dawid@dawidapps.dev";
export const GITHUB_URL = "https://github.com/dawidp67";
export const RESUME_URL = "TODO: add public/resume.pdf";

export const PRICE_FROM = 450;
export const CARE_PLAN_MONTHLY = 35;

export const INCLUDED: string[] = [
  "A site designed for phones first",
  "A contact form that sends to your email",
  "Set up on your domain and live",
  "Set up so Google can find it",
  "Linked to your Google Business Profile",
];

/** The three steps on /contact, from first message to a live site. [title, body] */
export const PROCESS: [string, string][] = [
  ["Tell me about your business", "Fill out the form. Within a couple of days I'll write back with what I'd build and what it costs."],
  ["I design and build it", "Designed for phones first. You see it and tell me what to change before it goes live."],
  ["It goes live", `On your own domain, with a contact form that sends to your email. After launch, the care plan is $${CARE_PLAN_MONTHLY}/month.`],
];

export const ABOUT: [string, string][] = [
  ["Hi", "I'm Dawid Pankiewicz, a high school sophomore in Des Plaines, Illinois. I mostly build iOS apps in Swift, plus web tools when a problem calls for one."],
  ["What I care about", "Building things people actually use. My favorite projects started with a real person who had a problem."],
  ["Next", "Taking AP Computer Science A next year, working through USACO, and getting Studio on the App Store."],
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: "Sophomore year · 2026–27",
    items: [
      "Python Grader, now used by about 40 students in two classes",
      "AP World Study Hub, a new chapter every week",
      "Studio, submitted to the 2026 Congressional App Challenge",
      "Started building StopBy",
      "Planned Sideline Replay with my football coach",
      "USACO, for data structures and algorithms without AI",
    ],
  },
  {
    period: "Summer 2026",
    items: [
      "Rubik's cube solver for 2×2 through 6×6, solving in a background worker",
      "2026 World Cup bracket predictor with FIFA's third-place rules",
      "Website concepts for local Chicago-area businesses",
    ],
  },
  {
    period: "Freshman year · 2025–26",
    items: [
      "PickyUp, my first full iOS app with a backend",
      "Started building Studio",
    ],
  },
];
