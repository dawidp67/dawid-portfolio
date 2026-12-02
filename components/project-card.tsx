// One numbered row in the work list. Projects with a detail page are links; the rest are plain.
// Last changed: 2026-12-02

import Image from "next/image";
import Link from "next/link";
import { hasDetailPage, isTodo } from "@/lib/content";
import type { Project } from "../content/types";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const rowCls =
  "group grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 border-b py-7 sm:grid-cols-[3rem_auto_1fr_auto] sm:items-center sm:gap-x-8 sm:py-10";

export function ProjectCard({ project: p, index }: { project: Project; index: number }) {
  const linked = hasDetailPage(p);
  const tagline = isTodo(p.tagline) ? null : p.tagline;
  const body = (
    <>
      <span className="hidden font-mono text-sm text-faint sm:block">{String(index + 1).padStart(2, "0")}</span>
      <Image
        src={p.icon}
        alt=""
        width={64}
        height={64}
        unoptimized={p.icon.endsWith(".svg")}
        className="size-12 rounded-[22%] sm:size-16"
      />
      <div>
        <h3 className="text-title font-medium motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1">
          {p.title ?? p.name}
        </h3>
        {tagline && <p className="mt-1 max-w-xl text-muted-foreground">{tagline}</p>}
      </div>
      <dl className="col-span-2 flex gap-6 text-sm sm:col-span-1 sm:block sm:text-right">
        {linked && (
          <>
            <dt className="sr-only">Category</dt>
            <dd>{p.category}</dd>
          </>
        )}
        <dt className="sr-only">Status</dt>
        <dd className={linked ? "text-muted-foreground" : ""}>{p.status}</dd>
      </dl>
    </>
  );
  return (
    <li className="reveal">
      {linked ? (
        <Link href={`/work/${p.id}`} className={`${rowCls} ${focus}`}>
          {body}
        </Link>
      ) : (
        <div className={rowCls}>{body}</div>
      )}
    </li>
  );
}
