// Home page: hero, work list, websites, about and contact.
// Last changed: 2026-12-02

import { Hero } from "@/components/hero";
import { Work } from "@/components/work";
import { Concepts } from "@/components/concepts";
import { About } from "@/components/about";
import { Hire } from "@/components/hire";

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Concepts />
      <About />
      <Hire />
    </>
  );
}
