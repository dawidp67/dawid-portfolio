// Project detail page, generated statically for projects that have real content.
// Last changed: 2026-12-01

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import sharp from "sharp";
import path from "node:path";
import { detailProjects, isTodo, visible } from "@/lib/content";
import { Todo } from "@/components/todo";
import type { Shot } from "../../../content/types";

export const dynamicParams = false;

type Props = { params: Promise<{ id: string }> };

const find = (id: string) => detailProjects().find((p) => p.id === id);
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export const generateStaticParams = () => detailProjects().map((p) => ({ id: p.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = find((await params).id);
  if (!p) return {};
  return { title: p.title ?? p.name, description: isTodo(p.tagline) ? undefined : p.tagline };
}

async function ShotFigure({ shot }: { shot: Shot }) {
  const { width = 1, height = 1 } = await sharp(path.join(process.cwd(), "public", shot.src)).metadata();
  const img = <Image src={shot.src} alt={shot.alt} width={width} height={height} className="h-auto w-full" />;
  if (shot.frame === "phone") {
    return (
      <div className="mx-auto w-full max-w-[16rem] rounded-[2rem] border-4 border-foreground/80 bg-card p-1.5">
        <div className="overflow-hidden rounded-[1.5rem]">{img}</div>
      </div>
    );
  }
  return (
    <div className="overflow-hidden border">
      <div className="flex gap-1.5 border-b bg-card px-3 py-2" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-2.5 rounded-full border border-faint" />
        ))}
      </div>
      {img}
    </div>
  );
}

export default async function ProjectPage({ params }: Props) {
  const p = find((await params).id);
  if (!p) notFound();
  const stats = visible(p.stats, ([, v]) => v);
  const sections = visible(p.sections, ([, body]) => body);
  const phone = p.shots.every((s) => s.frame === "phone");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-16">
      <Link href="/#work" className={`inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground ${focus}`}>
        <ArrowLeft className="size-4" aria-hidden /> Work
      </Link>

      <h1 className="text-hero mt-10 max-w-5xl font-medium [overflow-wrap:anywhere]">{p.title ?? p.name}</h1>
      <p className="text-lead mt-6 max-w-2xl text-muted-foreground">
        {isTodo(p.tagline) ? <Todo>{p.tagline}</Todo> : p.tagline}
      </p>
      <p className="mt-6 font-mono text-label uppercase text-muted-foreground">
        {p.category} · {p.status}
      </p>

      {stats.length > 0 && (
        <dl className="mt-10 grid gap-6 border-y py-6 sm:grid-cols-3">
          {stats.map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-label uppercase text-muted-foreground">{k}</dt>
              <dd className="mt-2">{isTodo(v) ? <Todo>{v}</Todo> : v}</dd>
            </div>
          ))}
        </dl>
      )}

      {p.links.length > 0 && (
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          {p.links.map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener"
                className={`inline-flex items-center gap-1.5 text-sm font-medium underline decoration-foreground/30 underline-offset-[6px] hover:decoration-foreground ${focus}`}
              >
                {label} <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      )}

      {p.shots.length > 0 && (
        <div className={`mt-12 grid gap-8 ${phone ? "sm:grid-cols-3" : "lg:grid-cols-2"}`}>
          {p.shots.map((s) => (
            <ShotFigure key={s.src} shot={s} />
          ))}
        </div>
      )}

      <div className="mt-16 border-t border-foreground">
        {sections.map(([h, body]) => (
          <section key={h} className="grid gap-4 border-b py-8 sm:grid-cols-[14rem_1fr] sm:gap-8 sm:py-10">
            <h2 className="font-mono text-label uppercase text-muted-foreground">{h}</h2>
            <p className="max-w-2xl text-lead">{isTodo(body) ? <Todo>{body}</Todo> : body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
