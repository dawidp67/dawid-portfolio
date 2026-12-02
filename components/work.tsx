// The #work section: mono label plus the numbered project list between hairline rules.
// Last changed: 2026-12-01

import { projects } from "../content/projects";
import { ProjectCard } from "@/components/project-card";

export function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl scroll-mt-16 px-4 pb-20 sm:px-8 sm:pb-28">
      <h2 className="mb-2 font-mono text-label uppercase text-muted-foreground">Work</h2>
      <ol className="border-t border-foreground">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </ol>
    </section>
  );
}
