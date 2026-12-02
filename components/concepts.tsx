// The #websites section: before/after sliders for concept redesigns. Renders nothing in production
// until a concept is approved. Visibility is decided here on the server so only visible strings reach the client.
// Last changed: 2026-12-02

import { visibleConcepts, visible, isTodo } from "@/lib/content";
import { BeforeAfter } from "@/components/before-after";
import { Todo } from "@/components/todo";

export function Concepts() {
  const concepts = visibleConcepts();
  if (concepts.length === 0) return null;
  return (
    <section id="websites" className="mx-auto max-w-6xl scroll-mt-16 px-4 pb-20 sm:px-8 sm:pb-28">
      <h2 className="mb-2 font-mono text-label uppercase text-muted-foreground">Websites</h2>
      <div className="border-t border-foreground">
        {concepts.map((c) => (
          <article key={c.id} className="reveal py-8">
            <h3 className="text-title font-medium">{c.business}</h3>
            <p className="mt-1 text-muted-foreground">{c.label}</p>
            {!c.approved && (
              <p className="mt-2 inline-block bg-yellow-300 px-1 font-mono text-label uppercase text-black">
                Not approved by the business yet
              </p>
            )}
            <BeforeAfter className="mt-6 mx-auto max-w-xs md:hidden" before={c.before.phone} after={c.after.phone} alt={c.business} width={375} height={812} />
            <BeforeAfter className="mt-6 hidden md:block" before={c.before.desktop} after={c.after.desktop} alt={c.business} width={1280} height={800} />
            {visible(c.notes, (n) => n).map((n) => (
              <p key={n} className="mt-4 max-w-prose">
                {isTodo(n) ? <Todo>{n}</Todo> : n}
              </p>
            ))}
            <a href={c.liveUrl} className="mt-4 inline-block underline underline-offset-4">
              See the full concept
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
