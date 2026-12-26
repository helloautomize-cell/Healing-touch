// Patient answer pages shown under /guides/<slug>/.
import type { Answer } from "./types";
import pages1 from "./pages-1.json";
import pages2 from "./pages-2.json";
import pages3 from "./pages-3.json";
import pages4 from "./pages-4.json";
import pages5 from "./pages-5.json";
import pages6 from "./pages-6.json";
import pages7 from "./pages-7.json";
import pages8 from "./pages-8.json";
import pages9 from "./pages-9.json";
import pages10 from "./pages-10.json";
import pages11 from "./pages-11.json";
import pages12 from "./pages-12.json";

export type { Answer, AnswerBlock } from "./types";

export const ANSWERS: Answer[] = [...pages1, ...pages2, ...pages3, ...pages4, ...pages5, ...pages6, ...pages7, ...pages8, ...pages9, ...pages10, ...pages11, ...pages12] as Answer[];

export function getAnswer(slug: string): Answer | undefined {
  return ANSWERS.find((a) => a.slug === slug);
}

/** Newest first, for the guides listing. */
export function answersByDate(): Answer[] {
  return [...ANSWERS].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}
