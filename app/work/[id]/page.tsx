// Project case study, generated statically for projects that have real content: hero with facts and links,
// real screenshots (phone screens in Apple's bezel), an optional quote, then the write-up section by section.
// Link previews use public/og/<id>.png when scripts/og-images.mts has made one.
// Last changed: 2026-12-07

import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { detailProjects, isTodo, SHOW_TODOS, visible } from "@/lib/content";
import { FadeIn, RevealText } from "@/components/fx";
import { Highlights, Phone, Screen, Section, Slide } from "@/components/ui-bits";
import { Todo } from "@/components/todo";

export const dynamicParams = false;

type Props = { params: Promise<{ id: string }> };

const find = (id: string) => detailProjects().find((p) => p.id === id);
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export const generateStaticParams = () => detailProjects().map((p) => ({ id: p.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = find((await params).id);
  if (!p) return {};
  const title = p.title ?? p.name;
  const description = isTodo(p.tagline) ? undefined : p.tagline;
  // Per-project preview from scripts/og-images.mts; without one, the site-wide preview is used.
  const og = `/og/${p.id}.png`;
  if (!existsSync(join(process.cwd(), "public", og))) return { title, description };
  const images = [{ url: og, width: 1200, height: 630, alt: `${title}: ${description ?? p.category}` }];
  return {
    title,
    description,
    openGraph: { title: `${title} · Dawid Pankiewicz`, description, images },
    twitter: { card: "summary_large_image", title: `${title} · Dawid Pankiewicz`, description, images },
  };
}

export default async function ProjectPage({ params }: Props) {
  const p = find((await params).id);
  if (!p) notFound();
  const stats = visible(p.stats, ([, v]) => v);
  const sections = visible(p.sections, ([, body]) => body);
  const phones = p.shots.filter((s) => s.frame === "phone");
  const screens = p.shots.filter((s) => s.frame === "browser");
  const others = detailProjects().filter((x) => x.id !== p.id);
  const next = others[(detailProjects().findIndex((x) => x.id === p.id)) % others.length];

  return (
    <>
      <Section tone="dark" overlap={false} className="overflow-hidden">
        <div className="shell pb-24 pt-32 sm:pb-28 sm:pt-40">
          <Link href="/work" className={`inline-flex items-center gap-2 rounded-full text-sm text-muted-foreground hover:text-foreground ${focus}`}>
            <ArrowLeft className="size-4" aria-hidden /> All work
          </Link>
          <p className="eyebrow mt-10">
            {p.category} · {p.status}
          </p>
          <RevealText as="h1" className="mt-5 text-hero font-medium [overflow-wrap:anywhere]">
            {p.title ?? p.name}
          </RevealText>
          <p className="mt-6 max-w-2xl text-lead text-muted-foreground">{isTodo(p.tagline) ? <Todo>{p.tagline}</Todo> : p.tagline}</p>
          <Highlights items={p.highlights} className="mt-6" />

          {stats.length > 0 && (
            <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-3">
              {stats.map(([k, v]) => (
                <div key={k} className="bg-background p-5">
                  <dt className="eyebrow">{k}</dt>
                  <dd className="mt-2">{isTodo(v) ? <Todo>{v}</Todo> : v}</dd>
                </div>
              ))}
            </dl>
          )}

          {p.links.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-3">
              {p.links.map(([label, href], i) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener" className={`btn ${i === 0 ? "btn-primary" : "btn-quiet"} ${focus}`}>
                    <Slide>{label}</Slide> <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          )}

          {phones.length > 0 && (
            <FadeIn className="mt-20 flex items-end justify-center gap-4 sm:gap-8">
              {phones.slice(0, 4).map((s, i) => (
                <Phone
                  key={s.src}
                  src={s.src}
                  alt={s.alt}
                  priority={i < 2}
                  className={`w-[42%] max-w-56 shrink-0 sm:w-[23%] ${i % 2 ? "sm:translate-y-10" : ""} ${i > 1 ? "hidden sm:block" : ""}`}
                />
              ))}
            </FadeIn>
          )}
          {screens.length > 0 && (
            <FadeIn className="mt-20 grid gap-6 lg:grid-cols-2">
              {screens.map((s, i) => (
                <Screen key={s.src} src={s.src} alt={s.alt} width={s.width} height={s.height} className={i === 0 && screens.length % 2 ? "lg:col-span-2" : ""} />
              ))}
            </FadeIn>
          )}
        </div>
      </Section>

      <Section tone="cream">
        <div className="shell section-pad">
          {p.quote && (SHOW_TODOS || (!isTodo(p.quote.text) && !isTodo(p.quote.by))) && (
            <figure className="mb-16 max-w-4xl sm:mb-20">
              <blockquote
                className={`font-display font-medium tracking-[-0.025em] text-balance ${
                  p.quote.text.length > 120
                    ? "text-[clamp(1.45rem,1rem+1.6vw,2.3rem)] leading-[1.18]"
                    : "text-[clamp(1.8rem,1rem+2.8vw,3.2rem)] leading-[1.12]"
                }`}
              >
                {isTodo(p.quote.text) ? <Todo>{p.quote.text}</Todo> : <>&ldquo;{p.quote.text}&rdquo;</>}
              </blockquote>
              <figcaption className="mt-6 text-muted-foreground">
                {isTodo(p.quote.by) ? <Todo>{p.quote.by}</Todo> : p.quote.by}
              </figcaption>
            </figure>
          )}
          {sections.map(([h, body]) => (
            <section key={h} className="grid gap-4 border-b py-10 first:pt-0 last:border-0 sm:grid-cols-[14rem_1fr] sm:gap-10 sm:py-14">
              <h2 className="eyebrow pt-2">{h}</h2>
              <FadeIn y={14}>
                <p className="max-w-2xl font-display text-[clamp(1.25rem,1rem+0.8vw,1.6rem)] leading-[1.45] tracking-[-0.01em]">
                  {isTodo(body) ? <Todo>{body}</Todo> : body}
                </p>
              </FadeIn>
            </section>
          ))}
        </div>
      </Section>

      {next && (
        <Section tone="dark">
          <Link href={`/work/${next.id}`} className={`group block ${focus}`}>
            <div className="shell section-pad">
              <p className="eyebrow">Next project</p>
              <p className="mt-4 flex items-center gap-4 font-display text-[clamp(2.4rem,1.2rem+4.5vw,5rem)] font-medium tracking-[-0.03em]">
                {next.title ?? next.name}
                <ArrowUpRight className="size-[0.6em] text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
              </p>
              {!isTodo(next.tagline) && <p className="mt-3 max-w-xl text-muted-foreground">{next.tagline}</p>}
            </div>
          </Link>
        </Section>
      )}
    </>
  );
}
