// Patient answer pages shown under /guides/<slug>/.
import type { Answer } from "./types";
import pages1 from "./pages-1.json";
import pages2 from "./pages-2.json";
import pages3 from "./pages-3.json";

export type { Answer, AnswerBlock } from "./types";

export const ANSWERS: Answer[] = [...pages1, ...pages2, ...pages3] as Answer[];

export function getAnswer(slug: string): Answer | undefined {
  return ANSWERS.find((a) => a.slug === slug);
}

/** Newest first, for the guides listing. */
export function answersByDate(): Answer[] {
  return [...ANSWERS].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}
