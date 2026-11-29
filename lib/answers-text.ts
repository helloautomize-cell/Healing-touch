// Plain-text and markdown renderings of the patient answer pages, for
// llms-full.txt and the /guides/<slug>/index.md mirrors.
import type { Answer, AnswerBlock } from "@/content/answers/types";
import { DOCTORS_FACTS } from "@/lib/site-config";
import { SITE_URL } from "@/lib/seo/url";

const absLinks = (s: string) =>
  s.replace(/\[([^\]]+)\]\((\/[^)]*)\)/g, (_m, l, h) => `[${l}](${SITE_URL}${h})`);
const plain = (s: string) =>
  s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1").replace(/\*\*/g, "");

function block(b: AnswerBlock, md: boolean): string {
  const t = md ? absLinks : plain;
  switch (b.t) {
    case "p":
      return t(b.text);
    case "h3":
      return md ? `### ${t(b.text)}` : t(b.text);
    case "ul":
      return b.items.map((i) => `- ${t(i)}`).join("\n");
    case "table": {
      if (!md) return [b.head.join(" | "), ...b.rows.map((r) => r.map(plain).join(" | "))].join("\n");
      const head = `| ${b.head.join(" | ")} |`;
      const sep = `| ${b.head.map(() => "---").join(" | ")} |`;
      return [head, sep, ...b.rows.map((r) => `| ${r.map(absLinks).join(" | ")} |`)].join("\n");
    }
  }
}

export function answerDoctor(a: Answer) {
  return DOCTORS_FACTS[a.doctor];
}

function render(a: Answer, md: boolean): string {
  const t = md ? absLinks : plain;
  const h = (lvl: number, s: string) => (md ? `${"#".repeat(lvl)} ${s}` : s);
  const doc = answerDoctor(a);
  const parts: string[] = [];
  parts.push(h(1, a.h1));
  parts.push(`Written by ${doc.name}. ${doc.reviewLine} Published ${a.date}, last reviewed ${a.date}.`);
  parts.push(h(2, "Quick answer"), t(a.quick));
  if (a.keyPoints.length) parts.push(h(2, "Key points"), a.keyPoints.map((k) => `- ${t(k)}`).join("\n"));
  for (const s of a.sections) {
    parts.push(h(2, s.h));
    for (const b of s.blocks) parts.push(block(b, md));
  }
  if (a.clinic) parts.push(h(2, "From the clinic"), t(a.clinic));
  if (a.urgent.length) parts.push(h(2, t(a.urgentLead) || "See a doctor urgently if"), a.urgent.map((u) => `- ${t(u)}`).join("\n"));
  if (a.faqs.length) {
    parts.push(h(2, "Questions"));
    for (const f of a.faqs) parts.push(h(3, f.q), t(f.a));
  }
  if (a.note) parts.push(h(2, `A note from ${doc.name}`), t(a.note));
  if (a.refs.length) parts.push(h(2, "References"), a.refs.map((r) => `- ${r}`).join("\n"));
  return parts.filter(Boolean).join("\n\n");
}

export const answerMarkdown = (a: Answer) => `${render(a, true)}\n`;
export const answerPlain = (a: Answer) => render(a, false);
