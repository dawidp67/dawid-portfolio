// 404 page in the site's style, with ways back.
// Last changed: 2026-12-03

import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Slide } from "@/components/ui-bits";

const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="That page doesn't exist." intro="The link might be old, or the page moved.">
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className={`btn btn-primary ${focus}`}>
          <Slide>Go home</Slide>
        </Link>
        <Link href="/work" className={`btn btn-quiet ${focus}`}>
          <Slide>See my work</Slide>
        </Link>
      </div>
    </PageHero>
  );
}
