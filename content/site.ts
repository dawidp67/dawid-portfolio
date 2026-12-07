// Site-wide facts: contact details, prices, the steps and FAQ on /contact, About text and the timeline.
// Last changed: 2026-12-07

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

/** Questions business owners ask, answered on /contact. Keep in step with the business playbook. [question, answer] */
export const FAQ: [string, string][] = [
  ["How much does a website cost?", `Websites start at $${PRICE_FROM}. Each extra page or feature, like a photo gallery or a full menu, is $50, and I'll tell you the total before I start. A simpler site can cost less.`],
  ["How long does it take?", "About a week once I have your photos and info."],
  ["What do you need from me?", "Your logo, 5 to 10 photos, your hours, services or menu with prices, and a couple of sentences about your business. No photos? I can use the ones from your Google listing or Instagram, with your OK."],
  ["How do I pay?", "Half up front and half when the site goes live, by Zelle or Venmo. You see the site and ask for changes before you pay the rest."],
  ["What's in the care plan?", `$${CARE_PLAN_MONTHLY} a month. I host the site, keep it running, make sure the contact form works, and make text and photo changes when you ask. It's optional: I can also hand the site over to an account in your name.`],
  ["What happens if I stop the care plan?", "I'll let you know first and give you a date. After that the site goes offline, but your domain stays yours. If you'd rather keep the site, I can move it to an account in your name."],
  ["Who owns the domain?", "You do. It's registered in your name and you pay for it, usually $10 to $20 a year. I set it up for you."],
  ["You're in high school. Is that a problem?", "You see the site before you pay the second half, and you own your domain. You can see my work on the Websites page, and I reply within a couple of days, even during school."],
];

export const ABOUT: [string, string][] = [
  ["Hi", "I'm Dawid Pankiewicz, a high school sophomore in Des Plaines, Illinois. I mostly build iOS apps in Swift, plus web tools when a problem calls for one."],
  ["What I care about", "Building things people actually use. My favorite projects started with a real person who had a problem."],
  ["Next", "Taking AP Computer Science A next year, working through USACO, and growing Studio now that it's on the App Store."],
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: "Sophomore year · 2026–27",
    items: [
      "Python Grader, now used by about 40 students in two classes",
      "AP World Study Hub, a new chapter every week",
      "Studio launched on the App Store in December",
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
