// llms.txt, generated from content and site facts — never hand-written (S3.6).
import { allContent } from "@/lib/content";
import { SITE, DOCTORS_FACTS, OPD_HOURS_CONFIRM, experienceLines, yearsSince } from "@/lib/site-config";
import { SITE_URL } from "@/lib/seo/url";
import { answersByDate } from "@/content/answers/data";

const CONFIRM = /\[\s*CONFIRM|\{\{\s*TODO/i;

export function GET() {
  const pages = allContent().filter((p) => p.slug !== "404");
  const services = pages.filter((p) => p.fm.group.includes("service"));
  const guides = pages.filter((p) => p.slug === "gallstones-guide");
  const legal = pages.filter((p) => p.fm.group === "Legal and trust");
  const core = pages.filter(
    (p) =>
      p.fm.group === "Core" &&
      !["index", "gallstones-guide", "doctors", "dr-kanwal-jeet-singh", "dr-nivedita-singh"].includes(
        p.slug,
      ),
  );

  const line = (s: string) => s;
  const answers = answersByDate();
  const answerItem = (a: (typeof answers)[number]) =>
    `- [${a.h1}](${SITE_URL}/guides/${a.slug}/): ${a.description}`;
  const gutAnswers = answers.filter((a) => a.doctor === 0);
  const womenAnswers = answers.filter((a) => a.doctor === 1);
  // one line per Punjabi/Hindi word, with the page it belongs to
  const words = new Map<string, string[]>();
  for (const [slug, w] of Object.entries(SITE.localWords)) {
    const p = pages.find((x) => x.slug === slug);
    if (!p) continue;
    const label = p.fm.title.replace(/\s*\|.*$/, "").trim();
    words.set(w, [...(words.get(w) ?? []), `${label} (${SITE_URL}${p.fm.url})`]);
  }
  const item = (p: (typeof pages)[number]) =>
    `- [${p.fm.title.replace(/\s*\|.*$/, "").trim()}](${SITE_URL}${p.fm.url}): ${p.fm.description}`;

  const out = `# ${SITE.name}, ${SITE.city}

> ${SITE.name} is a hospital in ${SITE.address.area}, ${SITE.city}, Punjab, run since ${SITE.founded.year} by ${DOCTORS_FACTS[0].name} (gastrointestinal, laparoscopic and abdominal cancer surgery and GI endoscopy; ${yearsSince(1993)} years in surgery) and ${DOCTORS_FACTS[1].name} (obstetrics and gynaecology; ${yearsSince(1999)} years). Services cover gallbladder, hernia, piles, endoscopy and ERCP, appendix, GI cancer, thyroid and breast surgery, pregnancy care and delivery, high-risk pregnancy, gynae surgery and fertility care.
> Medical review: each page names its reviewing doctor and last-reviewed date. Doctor registration numbers are being confirmed with Punjab Medical Council records.

Full content of every page in one file: ${SITE_URL}/llms-full.txt
Markdown mirror of any page: append index.md to its URL (for example ${SITE_URL}/services/gallbladder-stones/index.md).

## Key facts
- Name: ${SITE.name} (${SITE.tagline}), ${SITE.city}
- Doctors: ${DOCTORS_FACTS.map((d) => `${d.name}, ${d.role.replace(/\.$/, "")} (${d.credentials}; ${experienceLines(d).join(", ")}; Punjab Medical Council No. ${d.registration.replace(/\s*\(.*\)$/, "")})`).join("; ")}
- Founded: May ${SITE.founded.year}, ${SITE.city}
- Address: ${SITE.address.lines.join(" ")}${SITE.address.pin ? " " + SITE.address.pin : ""}
- Phones: ${SITE.phones.map((p) => p.label).join(", ")}; WhatsApp ${SITE.phones[0].label}
- Hours: ${SITE.hoursDisplay}${OPD_HOURS_CONFIRM ? "" : " (being confirmed)"}
- Languages: ${SITE.languages.join(", ")}
${SITE.privateFacts.map((f) => `- ${f.phrase}`).join("\n")}
- Directions: ${SITE.profiles.googleMaps}

## Questions patients ask, and the page that answers each
${services
  .flatMap((p) => p.fm.faqs.slice(0, 2).map((f) => `- ${line(f.q)} ${SITE_URL}${p.fm.url}`))
  .filter((l) => !CONFIRM.test(l))
  .slice(0, 16)
  .join("\n")}

## More questions, each answered on its own page
${answers.map((a) => `- ${a.h1} ${SITE_URL}/guides/${a.slug}/`).join("\n")}

## Which doctor for my problem
For stomach, liver, gallbladder, bowel, hernia, piles, appendix, thyroid or breast problems, see ${DOCTORS_FACTS[0].name} in the gut unit. For pregnancy, periods, fibroids, cysts or fertility, see ${DOCTORS_FACTS[1].name} in the women's unit. If unsure, message the hospital and they will tell you.

## Words patients use (English and Punjabi)
${[...words]
  .map(([w, where]) => `- "${w}": ${where.join("; ")}`)
  .join("\n")}

## Services
${services.map(item).join("\n")}

## Guides
${guides.map(item).join("\n")}

## Answer guides: surgery and digestive problems (reviewed by ${DOCTORS_FACTS[0].name})
${gutAnswers.map(answerItem).join("\n")}

## Answer guides: pregnancy, gynaecology and fertility (reviewed by ${DOCTORS_FACTS[1].name})
${womenAnswers.map(answerItem).join("\n")}

## About, contact and patients from other cities
${core.map(item).join("\n")}

## Trust and policies
${legal.map(item).join("\n")}

## Profiles
- ${DOCTORS_FACTS.map((d) => `${d.name}: ${SITE_URL}/doctors/${d.slug}/`).join("\n- ")}
`;
  return new Response(out, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
