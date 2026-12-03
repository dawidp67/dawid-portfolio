// /about: the About paragraphs (the first lights up as you scroll), then the timeline by school year,
// and a resume link once the PDF exists.
// Last changed: 2026-12-03

import type { Metadata } from "next";
import Link from "next/link";
import { ABOUT, RESUME_URL, TIMELINE } from "@/content/site";
import { isTodo } from "@/lib/content";
import { FadeIn, RevealText } from "@/components/fx";
import { PageHero } from "@/components/page-hero";
import { ScrollLit, Section, Slide } from "@/components/ui-bits";
import { Todo } from "@/components/todo";

export const metadata: Metadata = {
  title: "About",
  description: ABOUT[0][1],
};

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export default function AboutPage() {
  const [[, intro], ...rest] = ABOUT;
  return (
    <>
      <PageHero eyebrow="About" title="Hi, I'm Dawid." />

      <Section tone="cream">
        <div className="shell section-pad">
          <ScrollLit
            text={intro}
            className="max-w-5xl font-display text-[clamp(1.9rem,1rem+3.2vw,3.6rem)] font-medium leading-[1.12] tracking-[-0.025em]"
          />
          <div className="mt-20 grid max-w-4xl gap-10 md:grid-cols-2">
            {rest.map(([h, body]) => (
              <FadeIn key={h} y={14}>
                <h2 className="eyebrow">{h}</h2>
                <p className="mt-4 text-lg leading-relaxed">{body}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="dark">
        <div className="shell section-pad">
          <RevealText className="text-[clamp(2.2rem,1.2rem+3.6vw,4rem)] font-medium leading-[1.04] tracking-[-0.03em]">
            What I&apos;ve been up to.
          </RevealText>
          <ol className="mt-14">
            {TIMELINE.map((t) => (
              <li key={t.period} className="grid gap-4 border-t py-10 sm:grid-cols-[16rem_1fr] sm:gap-10">
                <h3 className="font-display text-xl font-medium text-gold">{t.period}</h3>
                <ul className="space-y-3">
                  {t.items.map((item) => (
                    <li key={item} className="text-lg">
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            {isTodo(RESUME_URL) ? (
              <Todo>{RESUME_URL}</Todo>
            ) : (
              <a href={RESUME_URL} className={`btn btn-primary ${focus}`}>
                <Slide>Download my resume</Slide>
              </a>
            )}
            <Link href="/work" className={`btn btn-quiet ${focus}`}>
              <Slide>See my work</Slide>
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
