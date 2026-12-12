// Tests for the content visibility rules and the migrated content data.
// Last changed: 2026-12-03

import { describe, expect, it } from "vitest";
import { projects } from "../content/projects";
import { concepts } from "../content/concepts";
import { CARE_PLAN_MONTHLY, PRICE_FROM, TIMELINE } from "../content/site";
import {
  detailProjects,
  formAction,
  formspreeAction,
  hasDetailPage,
  isTodo,
  visible,
  visibleConcepts,
} from "./content";

const byId = (id: string) => {
  const p = projects.find((x) => x.id === id);
  if (!p) throw new Error(`no project ${id}`);
  return p;
};

describe("content rules", () => {
  it("detects TODO strings", () => {
    expect(isTodo("TODO: pitch")).toBe(true);
    expect(isTodo("  TODO")).toBe(true);
    expect(isTodo("Todo list app")).toBe(false);
  });

  it("filters TODO items unless showTodos", () => {
    expect(visible(["a", "TODO: b"], (s) => s, false)).toEqual(["a"]);
    expect(visible(["a", "TODO: b"], (s) => s, true)).toEqual(["a", "TODO: b"]);
  });

  it("only gives detail pages to projects with real sections", () => {
    expect(hasDetailPage(byId("studio"))).toBe(true);
    expect(hasDetailPage(byId("stopby"))).toBe(false); // every section is TODO
    expect(detailProjects().map((p) => p.id)).not.toContain("stopby");
    expect(isTodo(byId("stopby").tagline)).toBe(true);
    expect(visible(byId("stopby").stats, ([, v]) => v, false)).toEqual([["Status", "Building now"]]);
  });

  it("hides unapproved concepts", () => {
    expect(visibleConcepts(false).map((c) => c.id)).toEqual(["rang"]); // Ivaska not approved yet
    expect(visibleConcepts(true).map((c) => c.id)).toEqual(["rang", "ivaska"]);
  });

  it("builds the Formspree action or null", () => {
    expect(formspreeAction(undefined)).toBeNull();
    expect(formspreeAction("")).toBeNull();
    expect(formspreeAction("TODO")).toBeNull();
    expect(formspreeAction("xabc123")).toBe("https://formspree.io/f/xabc123");
  });

  it("keeps the prices and leaves Gerardo out", () => {
    expect(PRICE_FROM).toBe(450);
    expect(CARE_PLAN_MONTHLY).toBe(35);
    expect(JSON.stringify([projects, concepts, TIMELINE])).not.toMatch(/gerardo/i);
  });
});

describe("shots", () => {
  it("every shot has positive integer width and height", () => {
    for (const s of projects.flatMap((p) => p.shots)) {
      expect(Number.isInteger(s.width) && s.width > 0, s.src).toBe(true);
      expect(Number.isInteger(s.height) && s.height > 0, s.src).toBe(true);
    }
  });
});

describe("formAction", () => {
  it("uses the Resend route when a key is set, else Formspree", () => {
    expect(formAction("abc", "re_key")).toBe("/api/send");
    expect(formAction("abc", undefined)).toBe("https://formspree.io/f/abc");
    expect(formAction(undefined, undefined)).toBeNull();
  });
});
