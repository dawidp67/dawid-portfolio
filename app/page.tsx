// Home page: hero, work list, websites and contact; the about section arrives in a later task.
// Last changed: 2026-12-02

import { Hero } from "@/components/hero";
import { Work } from "@/components/work";
import { Concepts } from "@/components/concepts";
import { Hire } from "@/components/hire";

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Concepts />
      <Hire />
    </>
  );
}
