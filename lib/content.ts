// Pure helpers that decide which content is visible. TODO strings and
// unapproved concepts show in dev only. No browser APIs, safe on the server.
// Last changed: 2026-12-01

import { projects } from "../content/projects";
import { concepts } from "../content/concepts";
import { RESUME_URL } from "../content/site";
import type { Concept, Project } from "../content/types";

export const isTodo = (value: string): boolean => /^\s*TODO/.test(value);

export const SHOW_TODOS: boolean = process.env.NODE_ENV !== "production";

export function visible<T>(items: T[], text: (item: T) => string, showTodos = SHOW_TODOS): T[] {
  return showTodos ? items : items.filter((i) => !isTodo(text(i)));
}

export const hasDetailPage = (p: Project): boolean => p.sections.some(([, body]) => !isTodo(body));

export const detailProjects = (): Project[] => projects.filter(hasDetailPage);

export const visibleConcepts = (showUnapproved = SHOW_TODOS): Concept[] =>
  showUnapproved ? concepts : concepts.filter((c) => c.approved);

export const resumeHref = (): string | null => (isTodo(RESUME_URL) ? null : RESUME_URL);

/** Where the forms post: our own Resend route once RESEND_API_KEY is set, else Formspree. */
export function formAction(id: string | undefined, resendKey: string | undefined = process.env.RESEND_API_KEY): string | null {
  return resendKey ? "/api/send" : formspreeAction(id);
}

export function formspreeAction(id: string | undefined): string | null {
  if (!id || isTodo(id)) return null;
  return `https://formspree.io/f/${id}`;
}
