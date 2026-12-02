// Temporary: three visual-direction mockups (hero + two work cards) for Dawid to pick from.
// Deleted at the end of Task 3. Last changed: 2026-12-01

import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "../../content/projects";
import type { Project } from "../../content/types";

export const metadata: Metadata = { title: "Mockups", robots: { index: false } };

const work: Project[] = projects.filter((p) => p.id === "studio" || p.id === "grader");
const title = (p: Project) => p.title ?? p.name;
const NAV = ["Work", "Websites", "Contact"];
// globals.css styles h1-h3 unlayered, so a utility class cannot override it; inline style can.
const sans = { fontFamily: "var(--font-sans), system-ui, sans-serif" };

function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-y border-zinc-300 bg-zinc-100 px-4 py-3 text-center font-mono text-xs tracking-wide text-zinc-700 uppercase">
      {children}
    </div>
  );
}

/* A: warm paper, ink, hairline rules, oversized type, numbered list rows. */
function VariantA() {
  return (
    <section className="bg-[#f6f3ec] text-[#15130f]">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <nav className="flex items-center justify-between border-b border-[#d9d3c5] py-5 text-sm">
          <span className="font-medium">Dawid Pankiewicz</span>
          <ul className="flex gap-5 sm:gap-8">
            {NAV.map((n) => (
              <li key={n}>
                <a href={`#a-${n.toLowerCase()}`} className="text-[#6f6a60] underline-offset-4 hover:text-[#15130f] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#15130f]">
                  {n}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <header className="py-16 sm:py-28">
          <h1 className="max-w-5xl text-[44px] leading-[0.98] font-medium tracking-[-0.03em] sm:text-7xl lg:text-[104px]">
            I&apos;m Dawid. <span className="text-[#8a8478]">I build iPhone apps and websites.</span>
          </h1>
          <div className="mt-10 flex flex-col gap-8 border-t border-[#d9d3c5] pt-6 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-lg text-[#6f6a60]">High school developer, Chicago area.</p>
            <div className="flex flex-wrap items-center gap-6">
              <a href="#a-work" className="inline-flex items-center gap-2 bg-[#15130f] px-6 py-3.5 text-sm font-medium text-[#f6f3ec] hover:bg-[#2b2822] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#15130f]">
                See my work <ArrowRight className="size-4" aria-hidden />
              </a>
              <a href="#a-websites" className="text-sm font-medium underline decoration-[#15130f]/30 underline-offset-[6px] hover:decoration-[#15130f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#15130f]">
                Get a website
              </a>
            </div>
          </div>
        </header>

        <div id="a-work" className="pb-20 sm:pb-28">
          <h2 className="mb-2 font-mono text-xs tracking-[0.2em] text-[#6f6a60] uppercase">Work</h2>
          <ol className="border-t border-[#15130f]">
            {work.map((p, i) => (
              <li key={p.id}>
                <a href={`#a-${p.id}`} className="group grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 border-b border-[#d9d3c5] py-7 sm:grid-cols-[3rem_auto_1fr_auto] sm:items-center sm:gap-x-8 sm:py-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15130f]">
                  <span className="hidden font-mono text-sm text-[#8a8478] sm:block">0{i + 1}</span>
                  <Image src={p.icon} alt="" width={64} height={64} className="size-12 rounded-[22%] sm:size-16" />
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight sm:text-4xl motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1">
                      {title(p)}
                    </h3>
                    <p className="mt-1 max-w-xl text-[#6f6a60]">{p.tagline}</p>
                  </div>
                  <dl className="col-span-2 flex gap-6 text-sm sm:col-span-1 sm:block sm:text-right">
                    <dt className="sr-only">Category</dt>
                    <dd>{p.category}</dd>
                    <dt className="sr-only">Status</dt>
                    <dd className="text-[#6f6a60]">{p.status}</dd>
                  </dl>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* B: near-black, soft violet/cyan glow, floating glass nav, gradient-border cards. */
function VariantB() {
  return (
    <section className="relative isolate overflow-hidden bg-[#08080b] text-zinc-100">
      <div aria-hidden className="pointer-events-none absolute top-[-220px] left-1/2 -z-10 h-[520px] w-[900px] max-w-[160vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(124,108,255,0.38),rgba(34,211,238,0.12)_55%,transparent)] blur-2xl" />
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <div className="pt-5">
          <nav className="mx-auto flex max-w-3xl items-center justify-between rounded-full border border-white/10 bg-white/[0.04] py-2.5 pr-2 pl-4 text-sm backdrop-blur-md sm:pl-5">
            <span className="font-medium">Dawid Pankiewicz</span>
            <ul className="flex gap-0.5">
              {NAV.map((n) => (
                <li key={n}>
                  <a href={`#b-${n.toLowerCase()}`} className="rounded-full px-2 py-1.5 text-zinc-400 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#a99dff] sm:px-3.5">
                    {n}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <header className="py-20 text-center sm:py-32">
          <h1 className="mx-auto max-w-3xl text-[40px] leading-[1.05] font-semibold tracking-[-0.02em] sm:text-6xl">
            I&apos;m Dawid.{" "}
            <span className="bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">I build iPhone apps and websites.</span>
          </h1>
          <p className="mt-6 text-lg text-zinc-400">High school developer, Chicago area.</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#b-work" className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-black shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_8px_32px_-4px_rgba(124,108,255,0.6)] hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a99dff] motion-safe:transition-colors">
              See my work <ArrowRight className="size-4" aria-hidden />
            </a>
            <a href="#b-websites" className="inline-flex h-11 items-center rounded-full border border-white/15 bg-white/[0.03] px-6 text-sm font-medium text-zinc-200 hover:border-white/30 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a99dff] motion-safe:transition-colors">
              Get a website
            </a>
          </div>
        </header>

        <div id="b-work" className="pb-24 sm:pb-32">
          <h2 className="sr-only">Work</h2>
          <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            {work.map((p) => (
              <li key={p.id} className="rounded-3xl bg-gradient-to-b from-white/15 via-white/[0.06] to-white/[0.02] p-px">
                <a
                  href={`#b-${p.id}`}
                  style={{ backgroundImage: `radial-gradient(120% 70% at 0% 0%, ${p.color}40, transparent 60%)` }}
                  className="group flex h-full flex-col rounded-[calc(1.5rem-1px)] bg-[#0e0e13] p-6 sm:p-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a99dff]"
                >
                  <div className="flex items-start justify-between">
                    <Image src={p.icon} alt="" width={64} height={64} className="size-14 rounded-[22%] shadow-[0_8px_30px_-6px_rgba(124,108,255,0.5)]" />
                    <ArrowUpRight className="size-5 text-zinc-500 group-hover:text-white motion-safe:transition motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" aria-hidden />
                  </div>
                  <h3 className="mt-8 text-2xl font-semibold tracking-tight">{title(p)}</h3>
                  <p className="mt-2 text-zinc-400">{p.tagline}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-8 text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-emerald-300">
                      <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
                      {p.status}
                    </span>
                    <span className="rounded-full border border-white/10 px-2.5 py-1 text-zinc-400">{p.category}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* C: shadcn-style zinc neutrals, faint grid behind the hero, one orange accent. */
const ACCENT = "#d9480f";
function VariantC() {
  return (
    <section className="bg-white text-zinc-950">
      <div className="border-b border-zinc-200">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 text-sm sm:px-8">
          <span className="flex items-center gap-2 font-semibold">
            <span className="size-2.5 rounded-sm" style={{ background: ACCENT }} aria-hidden />
            Dawid Pankiewicz
          </span>
          <ul className="flex gap-4 sm:gap-7">
            {NAV.map((n) => (
              <li key={n}>
                <a href={`#c-${n.toLowerCase()}`} className="text-zinc-600 hover:text-zinc-950 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9480f]">
                  {n}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <header className="relative border-b border-zinc-200">
        <div
          aria-hidden
          className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)] bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)] bg-[size:48px_48px]"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-24">
          <p className="flex items-center gap-2 text-sm font-medium text-zinc-600">
            <span className="size-1.5 rounded-full" style={{ background: ACCENT }} aria-hidden />
            High school developer, Chicago area.
          </p>
          <h1 style={sans} className="mt-5 max-w-3xl text-4xl leading-[1.1] font-semibold tracking-[-0.025em] sm:text-5xl lg:text-6xl">
            I&apos;m Dawid. I build <span style={{ color: ACCENT }}>iPhone apps</span> and{" "}
            <span style={{ color: ACCENT }}>websites</span>.
          </h1>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#c-work"
              style={{ background: ACCENT }}
              className="inline-flex h-10 items-center gap-2 rounded-lg px-5 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_1px_2px_rgba(0,0,0,0.2)] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9480f] motion-safe:transition"
            >
              See my work <ArrowRight className="size-4" aria-hidden />
            </a>
            <a href="#c-websites" className="inline-flex h-10 items-center rounded-lg border border-zinc-300 bg-white px-5 text-sm font-medium shadow-xs hover:bg-zinc-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9480f]">
              Get a website
            </a>
          </div>
        </div>
      </header>

      <div id="c-work" className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-20">
        <h2 className="text-sm font-semibold text-zinc-500">Work</h2>
        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          {work.map((p) => (
            <li key={p.id}>
              <a href={`#c-${p.id}`} className="group block h-full rounded-xl border border-zinc-200 bg-white p-5 shadow-xs hover:border-[#d9480f]/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9480f] motion-safe:transition sm:p-6">
                <div className="flex items-center gap-4">
                  <Image src={p.icon} alt="" width={56} height={56} className="size-12 rounded-[22%] ring-1 ring-zinc-200" />
                  <div className="min-w-0">
                    <h3 style={sans} className="font-semibold tracking-tight sm:text-lg">{title(p)}</h3>
                    <p className="text-sm text-zinc-500">{p.category}</p>
                  </div>
                  <ArrowUpRight className="ml-auto size-5 shrink-0 text-zinc-400 group-hover:text-[#d9480f] motion-safe:transition" aria-hidden />
                </div>
                <p className="mt-5 text-zinc-700">{p.tagline}</p>
                <p className="mt-5 inline-flex rounded-md bg-[#d9480f]/10 px-2 py-0.5 text-xs font-medium text-[#b23a0b]">{p.status}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Mockups() {
  return (
    <main>
      <Label>A — Light and editorial</Label>
      <VariantA />
      <Label>B — Dark with a subtle glow</Label>
      <VariantB />
      <Label>C — Neutral with one accent</Label>
      <VariantC />
    </main>
  );
}
