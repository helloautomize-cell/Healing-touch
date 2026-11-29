// "Questions patients ask" block: links a service or doctor page to the
// patient answer guides that belong to it, so every guide is linked both ways.
import type { JSX } from "react";
import Link from "next/link";
import { Spot } from "@/components/illustrations";
import { ANSWERS, answersByDate, type Answer } from "@/content/answers/data";

// Guides whose text links to a service page are attached to it automatically.
// These general-surgery guides link only to /services/, so they are placed by hand.
const EXTRA: Record<string, string[]> = {
  "/services/gallbladder-stones/": [
    "laparoscopic-vs-open-surgery",
    "laparoscopic-surgery-recovery-time",
    "laparoscopic-surgery-for-older-patients",
    "laparoscopic-surgery-cost-jalandhar",
  ],
  "/services/hernia-repair/": [
    "laparoscopic-vs-open-surgery",
    "laparoscopic-surgery-recovery-time",
    "laparoscopic-surgery-cost-jalandhar",
    "laparoscopic-surgery-for-older-patients",
    "second-opinion-before-surgery",
  ],
  "/services/appendix-surgery/": [
    "laparoscopic-vs-open-surgery",
    "laparoscopic-surgery-recovery-time",
    "how-to-choose-a-surgeon-jalandhar",
  ],
  "/services/gi-cancer-surgery/": ["second-opinion-before-surgery", "how-to-choose-a-surgeon-jalandhar"],
  "/services/thyroid-breast-surgery/": ["second-opinion-before-surgery", "how-to-choose-a-surgeon-jalandhar"],
  "/services/endoscopy-colonoscopy-ercp/": [
    "gastroenterologist-vs-surgical-gastroenterologist",
    "gastrointestinal-problems-treatment-without-surgery",
    "stomach-problems-see-gastro-surgeon",
  ],
  "/services/piles-fissure-fistula/": [
    "gastrointestinal-problems-treatment-without-surgery",
    "stomach-problems-see-gastro-surgeon",
  ],
};

const DOCTOR_INDEX: Record<string, 0 | 1> = {
  "/doctors/dr-kanwal-jeet-singh/": 0,
  "/doctors/dr-nivedita-singh/": 1,
};

const linksTo = (a: Answer, url: string) => JSON.stringify(a).includes(`](${url})`);

export function guidesFor(url: string, max = 6): Answer[] {
  const doc = DOCTOR_INDEX[url];
  let list: Answer[];
  if (doc !== undefined) {
    list = answersByDate().filter((a) => a.doctor === doc);
  } else {
    const auto = ANSWERS.filter((a) => linksTo(a, url));
    const extra = (EXTRA[url] ?? [])
      .map((s) => ANSWERS.find((a) => a.slug === s))
      .filter((a): a is Answer => !!a);
    list = [...auto, ...extra.filter((a) => !auto.includes(a))];
  }
  return list.slice(0, max);
}

/** First sentence of the description, for the card line. */
const lead = (d: string) => (d.match(/^[^.?!]+[.?!]/)?.[0] ?? d).trim();

export default function RelatedGuides({ url, max = 6 }: { url: string; max?: number }): JSX.Element | null {
  const guides = guidesFor(url, max);
  if (!guides.length) return null;
  return (
    <section>
      <div className="wrap">
        <div className="sec-head reveal rule-draw">
          <span className="eyebrow">Patient guides</span>
          <h2>
            {"Questions patients "}
            <em>ask</em>.
          </h2>
          <span className="rule" aria-hidden="true">
            <i /><i /><i /><i /><i /><i />
          </span>
        </div>{" "}
        <div className="cards" data-cascade="100">
          {guides.map((a) => (
            <Link key={a.slug} className="card tilt" href={`/guides/${a.slug}/`}>
              <Spot k={a.icon} cls="spot" />
              <h3>{a.h1}</h3>
              <p>{lead(a.description)}</p>
              <span className="more">
                {"Read the answer "}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
        <p style={{ marginTop: "22px" }}>
          <Link href="/guides/">All patient guides</Link>
        </p>
      </div>
    </section>
  );
}
