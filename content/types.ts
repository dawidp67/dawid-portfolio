// Shared types for the typed content files.
// Last changed: 2026-12-03

export type Shot = { src: string; width: number; height: number; frame: "phone" | "browser"; alt: string };

export type Project = {
  id: string;
  name: string;
  title?: string;
  /** Only real app icons; drawn placeholder icons were removed. */
  icon?: string;
  tagline: string;
  category: string;
  status: string;
  /** A line from someone who uses it. Hidden until both parts are filled in. */
  quote?: { text: string; by: string };
  /** Awards and moments worth calling out, shown as badges. */
  highlights?: string[];
  stats: [string, string][];
  links: [string, string][];
  shots: Shot[];
  sections: [string, string][];
};

export type Concept = {
  id: string;
  /** "client": built for and with the business. "concept": an unsolicited redesign. */
  kind: "client" | "concept";
  business: string;
  label: string;
  /** Short status line, e.g. "Launching soon". */
  status: string;
  /** Where the new site can be seen; a TODO string while it isn't live. */
  liveUrl: string;
  /** What was built, one short sentence each. */
  built: string[];
  before: { desktop: string; phone: string };
  after: { desktop: string; phone: string };
  notes: string[];
  approved: boolean;
};

export type TimelineEntry = { period: string; items: string[] };
