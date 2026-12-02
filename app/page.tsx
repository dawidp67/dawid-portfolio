// Home page: hero, work list and websites; about and contact sections arrive in later tasks.
// Last changed: 2026-12-01

import { Hero } from "@/components/hero";
import { Work } from "@/components/work";
import { Concepts } from "@/components/concepts";

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Concepts />
    </>
  );
}
