// /work: every app project. Projects with a write-up link to /work/<id>; the rest show their status.
// Only real screenshots are shown; projects without any are typeset instead of given a made-up picture.
// Last changed: 2026-12-03

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { hasDetailPage, isTodo } from "@/lib/content";
import { FadeIn } from "@/components/fx";
import { PageHero } from "@/components/page-hero";
import { Phone, Screen, Section, Highlights } from "@/components/ui-bits";
import type { Project } from "@/content/types";

export const metadata: Metadata = {
  title: "Work",
  description: "iOS apps and web tools Dawid Pankiewicz has built, from a study planner to an autograder used by two classes.",
};

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

function Visual({ p }: { p: Project }) {
  const s = p.shots[0];
  if (!s) {
    return (
      <div className="flex h-full items-end p-8">
        <span aria-hidden className="font-display text-[clamp(3.5rem,2rem+5vw,6rem)] font-medium leading-none tracking-[-0.04em] text-faint/40">
          {p.name}
        </span>
      </div>
    );
  }
  if (s.frame === "phone") {
    return (
      <div className="flex h-full items-end justify-center gap-4 overflow-hidden px-6">
        {p.shots.slice(0, 2).map((x, i) => (
          <Phone
            key={x.src}
            src={x.src}
            alt={x.alt}
            className={`w-36 shrink-0 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] sm:w-40 ${i === 0 ? "translate-y-12 group-hover:translate-y-6" : "translate-y-20 group-hover:translate-y-12"}`}
          />
        ))}
      </div>
    );
  }
  return (
    <div className="h-full overflow-hidden pl-8 pt-2">
      <Screen src={s.src} alt={s.alt} width={s.width} height={s.height} className="w-[120%] max-w-none translate-y-4 transition-transform duration-700 group-hover:-translate-y-1" />
    </div>
  );
}

function Tile({ p, wide }: { p: Project; wide: boolean }) {
  const linked = hasDetailPage(p);
  const inner = (
    <>
      <div className="p-8">
        <div className="flex items-start justify-between gap-4">
          <p className="eyebrow">{linked ? `${p.category} · ${p.status}` : p.status}</p>
          {linked && <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" aria-hidden />}
        </div>
        <h2 className="mt-3 text-[clamp(1.6rem,1.2rem+1.4vw,2.25rem)] font-medium tracking-[-0.02em]">{p.title ?? p.name}</h2>
        {!isTodo(p.tagline) && <p className="mt-2 max-w-lg text-muted-foreground">{p.tagline}</p>}
        <Highlights items={p.highlights} className="mt-4" />
      </div>
      <div className={`mt-auto ${wide ? "h-72 sm:h-80" : "h-64"}`}>
        <Visual p={p} />
      </div>
    </>
  );
  const cls = `group flex h-full flex-col overflow-hidden rounded-[2rem] border bg-card ${wide ? "md:col-span-2" : ""}`;
  return linked ? (
    <Link href={`/work/${p.id}`} className={`${cls} ${focus}`}>
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title="Things I've built."
        intro="Mostly iOS apps in Swift, plus web tools when a problem calls for one."
      />
      <Section tone="cream">
        <div className="shell section-pad">
          <ul className="grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <li key={p.id} className={i === 0 ? "md:col-span-2" : ""}>
                <FadeIn delay={(i % 2) * 0.08} className="h-full">
                  <Tile p={p} wide={i === 0} />
                </FadeIn>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
