import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges class names safely with Tailwind conflict resolution.
 * Strictly adheres to ibelick / ui-skills engineering guidelines.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
