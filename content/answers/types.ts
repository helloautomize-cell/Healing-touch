// Types for the patient answer pages.
import type { SpotKey } from "@/components/illustrations";

export type AnswerBlock =
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "h3"; text: string }
  | { t: "table"; head: string[]; rows: string[][] };

export type Answer = {
  slug: string;
  title: string;
  /** Optional shorter <title> when `title` is over 60 characters. */
  seoTitle?: string;
  description: string;
  doctor: 0 | 1;
  category: string;
  icon: SpotKey;
  date: string;
  readMin: number;
  keywords: string[];
  h1: string;
  quick: string;
  keyPoints: string[];
  sections: { h: string; blocks: AnswerBlock[] }[];
  clinic: string;
  urgentLead: string;
  urgent: string[];
  note: string;
  faqs: { q: string; a: string }[];
  consultTitle: string;
  consult: string[];
  related: string[];
  refs: string[];
};
