// Renders pending (TODO) copy highlighted in dev, and nothing in production.
// Last changed: 2026-12-01

import { SHOW_TODOS } from "@/lib/content";

export function Todo({ children }: { children: string }) {
  if (!SHOW_TODOS) return null;
  return <mark className="bg-yellow-300 px-1 text-black">{children}</mark>;
}
