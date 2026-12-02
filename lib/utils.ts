// Class-name merge helper used by all shadcn/ui components.
// Last changed: 2026-06-12

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
