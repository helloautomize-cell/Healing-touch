/* eslint-disable @next/next/no-img-element */
// Body for /guides/<slug>/ answer pages. Same markup and classes as the
// gallstones guide, with a service icon in place of the hero illustration.
import { Fragment, type JSX, type ReactNode } from "react";
import Link from "next/link";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { Spot } from "@/components/illustrations";
import { DOCTORS_FACTS, SITE } from "@/lib/site-config";
import { bookUrl, doctorUrl } from "@/lib/whatsapp";
import { ANSWERS, type Answer, type AnswerBlock } from "./data";

const DOCTOR_META = [
  { name: "Dr. Kanwal Jeet Singh", slug: "dr-kanwal-jeet-singh", w: 1312, h: 1199, role: "Surgeon, trained in surgical gastroenterology." },
  { name: "Dr. Nivedita Singh", slug: "dr-nivedita-singh", w: 1122, h: 1402, role: "Gynaecologist and obstetrician." },
] as const;

export function answerCrumbs(a: Answer) {
  return [{ label: "Home", href: "/" }, { label: "Patient guides", href: "/guides/" }, { label: a.category }];
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d} ${months[m - 1]} ${y}`;
}

/** Inline text: [label](href) links and **bold**. */
function Inline({ text }: { text: string }): JSX.Element {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<Link key={i++} href={m[2]}>{m[1]}</Link>);
    else out.push(<b key={i++}>{m[3]}</b>);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

function Block({ b }: { b: AnswerBlock }): JSX.Element {
  if (b.t === "p") return <p><Inline text={b.text} /></p>;
  if (b.t === "h3") return <h3><Inline text={b.text} /></h3>;
  if (b.t === "ul")
    return (
      <ul data-cascade="70">
        {b.items.map((it, i) => <li key={i}><Inline text={it} /></li>)}
      </ul>
    );
  return (
    <div style={{ "overflowX": "auto", "margin": "24px 0" }}>
      <table className="sg-table">
        <thead>
          <tr>{b.head.map((h, i) => <th key={i}><Inline text={h} /></th>)}</tr>
        </thead>
        <tbody>
          {b.rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j}><Inline text={c} /></td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export default function AnswerBody({ a }: { a: Answer }): JSX.Element {
  const doc = DOCTOR_META[a.doctor];
  const date = formatDate(a.date);
  const related = a.related
    .map((s) => ANSWERS.find((x) => x.slug === s))
    .filter((x): x is Answer => !!x)
    .slice(0, 2);
  return (
    <>
<section className="p-hero solo" style={{ "paddingBottom": "clamp(24px,3vw,40px)" }}>
<div className="wrap" style={{ "maxWidth": "900px" }}>
<div>
<Breadcrumbs items={answerCrumbs(a)} />{" "}<span className="eyebrow">{a.category} · Answer</span>{" "}<h1 style={{ "marginTop": "14px" }}>{a.h1}</h1>{" "}<div className="meta" style={{ "display": "flex", "gap": "12px", "alignItems": "center", "marginTop": "22px", "color": "var(--ink-2)", "fontSize": "15.5px" }}>
<img src={`/images/doctors/${doc.slug}.jpg`} alt="" style={{ "width": "44px", "height": "44px", "borderRadius": "50%", "objectFit": "cover" }} width={doc.w} height={doc.h} /><span><b style={{ "color": "var(--ink)" }}>{doc.name}</b><br />Published {date} · {a.readMin} min read</span>
          </div>
        </div>
      </div>
    </section>{" "}<div className="wrap" style={{ "maxWidth": "900px" }}><div style={{ "width": "150px", "maxWidth": "40vw", "margin": "0 auto 10px" }}><Spot k={a.icon} cls="" /></div></div>{" "}<section className="sec-tight" style={{ "paddingTop": "20px" }}>
<div className="wrap" style={{ "maxWidth": "900px" }}>
<article className="prose" style={{ "margin": "0 auto" }}>
<p className="answer">
<b>Quick answer:</b> <Inline text={a.quick} />
          </p>{" "}<div className="inbrief reveal">
<b>In brief</b>{" "}<ul>
{a.keyPoints.map((k, i) => <li key={i}><Inline text={k} /></li>)}
            </ul>
          </div>{" "}
{a.sections.map((s, i) => (
  <Fragment key={i}>
{s.h ? <h2 className="reveal">{s.h}</h2> : null}
{s.blocks.map((b, j) => <Block key={j} b={b} />)}
  </Fragment>
))}{" "}{a.clinic ? (<><h2 className="reveal">From the clinic</h2><p><Inline text={a.clinic} /></p></>) : null}{" "}{a.urgent.length ? (<div className="urgent">
<h3>{a.urgentLead}</h3><ul>
{a.urgent.map((u, i) => <li key={i}><Inline text={u} /></li>)}
            </ul><p style={{ "margin": "0" }}>{"In an emergency, call "}<b>108</b>{" or "}<b>112</b>.</p>
          </div>) : null}{" "}{a.note ? (<><h2 className="reveal">A note from the doctor</h2>{" "}<p className="scrub" style={{ "fontFamily": "var(--display)", "fontSize": "clamp(20px,2vw,25px)", "lineHeight": "1.4", "color": "var(--ink)", "margin": "22px 0" }}>
<Inline text={a.note} />
          </p></>) : null}{" "}<h2 className="reveal">Questions</h2>{" "}<div className="faq-list">
{a.faqs.map((f, i) => (
<details key={i} name="faq" open={i === 0}>
<summary>{f.q}</summary><p><Inline text={f.a} /></p>
            </details>
))}
          </div>{" "}<h2 className="reveal">{a.consultTitle}</h2>{" "}
{a.consult.map((c, i) => <p key={i}><Inline text={c} /></p>)}{" "}<div className="row" style={{ display: "flex", flexWrap: "wrap", gap: 12, margin: "22px 0 34px" }}>
<a className="btn primary" target="_blank" rel="noopener" href={bookUrl(a.h1)}>Book a consultation<span className="end"><Arrow /></span></a>
<a className="btn wa" target="_blank" rel="noopener" href={doctorUrl(doc.name)}>Ask {doc.name.split(" ").slice(0, 2).join(" ")} on WhatsApp</a>
<a className="btn" href={`tel:${SITE.phones[0].tel}`}>Call the hospital</a>
          </div>{" "}<div className="reviewer">
<img src={`/images/doctors/${doc.slug}.jpg`} alt="" loading="lazy" width={doc.w} height={doc.h} /><div>
<b>{DOCTORS_FACTS[a.doctor].reviewLine}</b><small>
Published {date} · Last reviewed {date} · This page is for general information and does not replace a consultation.
              </small>
            </div>
          </div>{" "}<h2 id="refs" className="reveal">References</h2>{" "}<ul className="refs reveal">
{a.refs.map((r, i) => <li key={i}>{r}</li>)}
          </ul>{" "}<p className="muted reveal" style={{ "fontSize": "14px" }}>
{"Content is reviewed against our "}<Link href="/editorial-policy/">editorial and medical review policy</Link>.
          </p>{" "}<p className="muted" style={{ "fontSize": "14px" }}>{"See all our "}<Link href="/guides/">patient guides</Link>.</p>
        </article>
      </div>
    </section>{" "}<section className="band sheet">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Next steps</span><h2>{"Related "}<em>reading</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="cards" data-cascade="100">
{related.map((r) => (
<Link key={r.slug} className="card tilt" href={`/guides/${r.slug}/`}>
<Spot k={r.icon} cls="spot" /><h3>{r.h1}</h3><p>{r.category}</p><span className="more">
{"Read the answer "}<Arrow />
            </span>
          </Link>
))}{" "}<Link className="card tilt" href={`/doctors/${doc.slug}/`}>
<Spot k={a.doctor === 0 ? "complex" : "preg"} cls="spot" /><h3>{doc.name}</h3><p>{doc.role}</p><span className="more">
{"Profile "}<Arrow />
            </span>
          </Link>{" "}<Link className="card tilt" href="/contact/">
<Spot k="scope" cls="spot" /><h3>Book a consultation</h3><p>Send your reports on WhatsApp before the visit.</p><span className="more">
{"Book "}<Arrow />
            </span>
          </Link>
        </div>
      </div>
    </section>
    </>
  );
}
