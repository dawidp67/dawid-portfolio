// Shared types for the typed content files.
// Last changed: 2026-12-01

export type Shot = { src: string; width: number; height: number; frame: "phone" | "browser"; alt: string };

export type Project = {
  id: string;
  name: string;
  title?: string;
  icon: string;
  color: string;
  tagline: string;
  category: string;
  status: string;
  stats: [string, string][];
  links: [string, string][];
  shots: Shot[];
  sections: [string, string][];
};

export type Concept = {
  id: string;
  business: string;
  label: string;
  liveUrl: string;
  before: { desktop: string; phone: string };
  after: { desktop: string; phone: string };
  notes: string[];
  approved: boolean;
};

export type TimelineEntry = { period: string; items: string[] };
