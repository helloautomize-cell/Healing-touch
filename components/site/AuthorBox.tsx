/* eslint-disable @next/next/no-img-element */
// "About the author" box for guides: credentials, experience, registration and
// the review date, in the same card style as the reviewer line it replaces.
import type { JSX } from "react";
import Link from "next/link";
import { DOCTORS_FACTS, experienceLines } from "@/lib/site-config";

const PHOTO = [
  { w: 1312, h: 1199 },
  { w: 1122, h: 1402 },
] as const;

export const regNo = (d: (typeof DOCTORS_FACTS)[number]) => d.registration.replace(/\s*\(.*\)$/, "");

export default function AuthorBox({ doctor, reviewed, note }: { doctor: number; reviewed: string; note?: string }): JSX.Element {
  const i = doctor === 1 ? 1 : 0;
  const d = DOCTORS_FACTS[i];
  return (
    <div className="reviewer" style={{ alignItems: "flex-start" }} aria-label="About the author">
      <img src={`/images/doctors/${d.slug}.jpg`} alt="" loading="lazy" width={PHOTO[i].w} height={PHOTO[i].h} />
      <div>
        <span className="eyebrow">About the author</span>{" "}
        <b style={{ display: "block", fontSize: "18px", color: "var(--ink)", marginTop: "4px" }}>{d.name}</b>
        <small>{d.role}</small>
        <small style={{ marginTop: "8px" }}>{d.qualifications.join(" · ")}</small>
        <small>{experienceLines(d).join(" · ")}</small>
        <small>{`Punjab Medical Council No. ${regNo(d)} · ${d.unit}, Healing Touch Hospital, Jalandhar`}</small>
        <small style={{ marginTop: "8px" }}>
          {`Written, medically reviewed and approved by ${d.name} on ${reviewed}. ${note ?? "This page is for general information and does not replace a consultation."}`}
        </small>
        <small style={{ marginTop: "8px" }}>
          <Link href={`/doctors/${d.slug}/`}>{`Full profile of ${d.name}`}</Link>
          {" · "}
          <Link href="/guides/">More patient guides</Link>
        </small>
      </div>
    </div>
  );
}
