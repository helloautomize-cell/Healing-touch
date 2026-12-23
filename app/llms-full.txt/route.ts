// llms-full.txt: the plain text of every indexable page (S3.7).
import { allContent, plainBody } from "@/lib/content";
import { SITE, DOCTORS_FACTS, OPD_HOURS_CONFIRM } from "@/lib/site-config";
import { SITE_URL } from "@/lib/seo/url";
import { answersByDate } from "@/content/answers/data";
import { answerPlain } from "@/lib/answers-text";

export function GET() {
  const header = `${SITE.name}, ${SITE.city}
${SITE.name} is a hospital in ${SITE.address.area}, ${SITE.city}, Punjab, run since ${SITE.founded.year} by ${DOCTORS_FACTS[0].name}, ${DOCTORS_FACTS[0].role.replace(/\.$/, "")}, and ${DOCTORS_FACTS[1].name} (${DOCTORS_FACTS[1].role.replace(/\.$/, "")}).
Address: ${SITE.address.lines.join(" ")}
Phones: ${SITE.phones.map((p) => p.label).join(", ")}; WhatsApp ${SITE.phones[0].label}
Hours: ${SITE.hoursDisplay}${OPD_HOURS_CONFIRM ? "" : " (being confirmed)"}
${SITE.privateFacts.map((f) => f.phrase).join("\n")}
`;

  const blocks = allContent()
    .filter((p) => p.slug !== "404")
    .map((p) => {
    const bar = "=".repeat(72);
    const type =
      p.fm.group === "Legal and trust"
        ? "POLICY"
        : p.fm.group.includes("service")
          ? "SERVICE"
          : p.slug === "gallstones-guide"
            ? "GUIDE"
            : "PAGE";
    const reviewed = /\[\s*CONFIRM|\{\{\s*TODO/i.test(p.fm.lastReviewed)
      ? p.fm.reviewer || "Not dated"
      : [p.fm.reviewer, p.fm.lastReviewed].filter(Boolean).join(", ") || "Not dated";
    return `${bar}\n${type}: ${p.fm.title.replace(/\s*\|.*$/, "").trim()}\nURL: ${SITE_URL}${p.fm.url}\nLast reviewed: ${reviewed}\n\n${plainBody(p)}`;
  });

  const answerBlocks = answersByDate().map(
    (a) =>
      `${"=".repeat(72)}\nANSWER: ${a.h1}\nURL: ${SITE_URL}/guides/${a.slug}/\nLast reviewed: ${DOCTORS_FACTS[a.doctor].name}, ${a.date}\n\n${answerPlain(a)}`,
  );
  blocks.push(...answerBlocks);

  const footer = `${"=".repeat(72)}
Medical review: every medical page names its reviewing doctor and last-reviewed date.
Doctors: ${DOCTORS_FACTS.map((d) => `${d.name} (${d.unit})`).join("; ")}. Registration numbers pending confirmation.
`;
  return new Response(`${header}\n${blocks.join("\n\n")}\n\n${footer}`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
