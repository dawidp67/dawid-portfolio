// Home: hero with real screens, a scroll-lit statement, selected app work, and the Vespera Visuals (formerly Rang Productions)
// before/after. Each section slides over the last. Full lists live on /work and /websites.
// Last changed: 2026-12-10

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projects } from "@/content/projects";
import { ABOUT } from "@/content/site";
import { visibleConcepts } from "@/lib/content";
import { FadeIn, HandNote, RevealText, Scribble } from "@/components/fx";
import { Highlights, Phone, ScrollLit, Screen, Section, Slide } from "@/components/ui-bits";
import { BeforeAfter } from "@/components/before-after";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";
const byId = (id: string) => projects.find((p) => p.id === id)!;

export default function Home() {
  const studio = byId("studio");
  const grader = byId("grader");
  const hub = byId("studyhub");
  const lead = visibleConcepts().find((c) => c.kind === "client");
  const care = ABOUT.find(([h]) => h === "What I care about")?.[1] ?? "";

  return (
    <>
      <Section tone="dark" overlap={false} className="overflow-hidden">
        <div className="shell pb-24 pt-36 sm:pb-32 sm:pt-44">
          <p className="eyebrow">High school developer · Chicago area</p>
          <RevealText as="h1" className="mt-6 max-w-5xl text-hero font-medium">
            I&apos;m Dawid. I build iPhone apps and{" "}
            <span className="relative inline-block text-gold">
              websites.
              <Scribble kind="underline" className="-bottom-2 left-0 h-4 w-full" delay={0.9} />
            </span>
          </RevealText>
          <div className="relative mt-10 flex flex-wrap items-center gap-3">
            <Link href="/work" className={`btn btn-primary ${focus}`}>
              <Slide>See my work</Slide>
            </Link>
            <Link href="/contact" className={`btn btn-quiet ${focus}`}>
              <Slide>Get a website</Slide>
            </Link>
            <HandNote className="left-[19rem] top-1 hidden -rotate-3 sm:block" delay={1.3}>
              that people actually use
            </HandNote>
          </div>

          <FadeIn delay={0.3} className="relative mt-20 h-[22rem] sm:h-[30rem] lg:h-[34rem]">
            {lead && (
              <Screen
                src={lead.after.desktop}
                alt={`The new ${lead.business} website`}
                width={1280}
                height={800}
                className="absolute right-0 top-6 w-[88%] sm:w-[70%] lg:w-[64%]"
              />
            )}
            <div className="absolute bottom-0 left-0 flex items-end gap-3 sm:left-4 sm:gap-5">
              <Phone src="/shots/studio/today.webp" alt="Studio's Home screen" priority className="w-28 -rotate-6 sm:w-44 lg:w-52" />
              <Phone src="/shots/studio/calendar.webp" alt="Studio's calendar" className="hidden w-44 translate-y-6 rotate-3 sm:block lg:w-52" />
            </div>
          </FadeIn>
        </div>
      </Section>

      <Section tone="cream">
        <div className="shell section-pad">
          <p className="eyebrow">What I care about</p>
          <ScrollLit
            text={care}
            className="mt-6 max-w-5xl font-display text-[clamp(1.9rem,1rem+3.2vw,3.6rem)] font-medium leading-[1.12] tracking-[-0.025em]"
          />
          <Link href="/about" className={`btn btn-quiet mt-12 ${focus}`}>
            <Slide>More about me</Slide>
          </Link>
        </div>
      </Section>

      <Section tone="dark">
        <div className="shell section-pad">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <RevealText className="max-w-2xl text-[clamp(2.2rem,1.2rem+3.6vw,4rem)] font-medium leading-[1.04] tracking-[-0.03em]">
              Apps I&apos;ve built.
            </RevealText>
            <Link href="/work" className={`inline-flex items-center gap-2 rounded-full text-sm font-medium ${focus}`}>
              All projects <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>

          <Link
            href="/work/studio"
            className={`group mt-14 grid overflow-hidden rounded-[2rem] border bg-card lg:grid-cols-[1fr_1.1fr] ${focus}`}
          >
            <div className="flex flex-col justify-between gap-10 p-8 sm:p-12">
              <div>
                <p className="eyebrow">{studio.category} · {studio.status}</p>
                <h3 className="mt-4 text-[clamp(2rem,1.4rem+2vw,3rem)] font-medium tracking-[-0.03em]">{studio.name}</h3>
                <p className="mt-4 max-w-md text-lg text-muted-foreground">{studio.tagline}</p>
                <Highlights items={studio.highlights} className="mt-6" />
              </div>
              <span className="inline-flex items-center gap-2 text-sm font-medium">
                <Slide>Read the case study</Slide> <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </span>
            </div>
            <div className="relative flex h-80 items-end justify-center gap-4 overflow-hidden bg-[radial-gradient(ellipse_at_bottom,rgba(233,180,92,0.18),transparent_70%)] px-6 sm:h-[26rem]">
              {studio.shots.slice(0, 3).map((s, i) => (
                <Phone
                  key={s.src}
                  src={s.src}
                  alt={s.alt}
                  className={`w-32 shrink-0 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] sm:w-40 ${
                    i === 1 ? "translate-y-10 group-hover:translate-y-4" : "translate-y-20 group-hover:translate-y-14"
                  } ${i === 2 ? "hidden sm:block" : ""}`}
                />
              ))}
            </div>
          </Link>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {[
              { p: grader, visual: <Screen src={grader.shots[0].src} alt={grader.shots[0].alt} width={grader.shots[0].width} height={grader.shots[0].height} className="w-[115%] max-w-none translate-x-6 translate-y-6 transition-transform duration-700 group-hover:translate-y-2" /> },
              { p: hub, visual: <Phone src={hub.shots[2].src} alt={hub.shots[2].alt} className="mx-auto w-40 translate-y-16 transition-transform duration-700 group-hover:translate-y-10" /> },
            ].map(({ p, visual }) => (
              <Link key={p.id} href={`/work/${p.id}`} className={`group flex flex-col overflow-hidden rounded-[2rem] border bg-card ${focus}`}>
                <div className="p-8">
                  <p className="eyebrow">{p.category}</p>
                  <h3 className="mt-3 text-2xl font-medium tracking-[-0.02em]">{p.title ?? p.name}</h3>
                  <p className="mt-2 text-muted-foreground">{p.tagline}</p>
                </div>
                <div className="mt-auto h-64 overflow-hidden pl-8">{visual}</div>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {lead && (
        <Section tone="cream">
          <div className="shell section-pad">
            <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-center">
              <div>
                <p className="eyebrow">Website · {lead.status}</p>
                <RevealText className="mt-4 text-[clamp(2.2rem,1.2rem+3.6vw,4rem)] font-medium leading-[1.04] tracking-[-0.03em]">
                  {`A new site for ${lead.business}.`}
                </RevealText>
                <p className="mt-6 max-w-md text-lg text-muted-foreground">{lead.built[0]}</p>
                <Link href="/websites" className={`btn btn-primary mt-10 ${focus}`}>
                  <Slide>See the before and after</Slide>
                </Link>
              </div>
              <div className="relative">
                <BeforeAfter
                  before={lead.before.desktop}
                  after={lead.after.desktop}
                  alt={`${lead.business} website`}
                  width={1280}
                  height={800}
                  className="rounded-2xl shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]"
                />
                <HandNote className="-top-9 right-4 rotate-2" delay={0.4}>
                  drag me
                </HandNote>
              </div>
            </div>
          </div>
        </Section>
      )}
    </>
  );
}
