// Generated from resources/preview/health-library.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
/* eslint-disable @next/next/no-img-element */
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { Scene } from "@/components/illustrations";
import Link from "next/link";
import { Spot } from "@/components/illustrations";
import { answersByDate } from "@/content/answers/data";

const DOC_IMG = [
  { name: "Dr. Kanwal Jeet Singh", src: "/images/doctors/dr-kanwal-jeet-singh.jpg", w: 1312, h: 1199 },
  { name: "Dr. Nivedita Singh", src: "/images/doctors/dr-nivedita-singh.jpg", w: 1122, h: 1402 },
] as const;

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

function cardDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS_SHORT[m - 1]} ${y}`;
}

export default function HealthLibraryBody(): JSX.Element {
  return (
    <>
<section className="p-hero">
<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Health library</span>{" "}<h1 style={{ "marginTop": "14px" }}>{"Read before you "}<em>decide</em>.</h1>{" "}<p className="lede">
Plain-language guides written and checked by our two doctors. They explain a condition and the choices you have. They do not replace a consultation.
          </p>
        </div>{" "}<div className="ill"><Scene name="book" /></div>
      </div>
    </section>{" "}<section className="sec-tight" style={{ "paddingTop": "0" }}>
<div className="wrap">
<div className="cards lib-one" data-cascade="90">
<Link className="post-card feature tilt" href="/guides/gallstones-when-does-surgery-help/" data-cat="gut">
<div className="cov"><Spot k="gall" cls="spot" /></div><div className="bd">
<span className="eyebrow">Gut unit · Guide</span><h2>Gallstones: when does surgery help?</h2><p className="muted" style={{ "margin": "0" }}>
Most gallstones never cause trouble. Here is how to tell when they need treatment, and what the operation involves.
              </p><div className="meta"><img src="/images/doctors/dr-kanwal-jeet-singh.jpg" alt="" width={1312} height={1199} /><span className="meta-text"><span>Dr. Kanwal Jeet Singh</span><span>6 min read · <time dateTime="2026-11">Nov 2026</time></span></span></div>
            </div>
          </Link>
        </div>{" "}<div className="sec-head reveal rule-draw" style={{ "marginTop": "clamp(40px,5vw,64px)" }}>
<span className="eyebrow">Patient questions</span><h2>{"Answers from our "}<em>doctors</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span><p>Short, direct answers to the questions patients ask us most often.</p>
        </div>{" "}<div className="cards" data-cascade="60">
{answersByDate().map((a) => {
  const d = DOC_IMG[a.doctor];
  return (
<Link key={a.slug} className="post-card tilt" href={`/guides/${a.slug}/`} data-cat={a.doctor === 0 ? "gut" : "women"}>
<div className="cov"><Spot k={a.icon} cls="spot" /></div><div className="bd">
<span className="eyebrow">{a.category}</span><h2>{a.h1}</h2><p className="muted" style={{ "margin": "0" }}>
{a.description}
              </p><div className="meta"><img src={d.src} alt="" width={d.w} height={d.h} loading="lazy" /><span className="meta-text"><span>{d.name}</span><span>{a.readMin} min read · <time dateTime={a.date}>{cardDate(a.date)}</time></span></span></div>
            </div>
          </Link>
  );
})}
        </div>
      </div>
    </section>{" "}<section className="band sheet">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Condition pages</span><h2>{"Read about a "}<em>condition</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span><p>Each page explains the condition, your options, what happens at the hospital, and when to seek urgent care.</p>
        </div>{" "}<div className="cards cond-cards" data-cascade="70">
<Link className="card tilt" href="/services/gallbladder-stones/">
<Spot k="gall" cls="spot" /><h3>Gallbladder stones</h3><span className="more">
{"Read "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/hernia-repair/">
<Spot k="hernia" cls="spot" /><h3>Hernia repair</h3><span className="more">
{"Read "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/piles-fissure-fistula/">
<Spot k="piles" cls="spot" /><h3>Piles, fissure and fistula</h3><span className="more">
{"Read "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/appendix-surgery/">
<Spot k="appendix" cls="spot" /><h3>Appendix</h3><span className="more">
{"Read "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/endoscopy-colonoscopy-ercp/">
<Spot k="scope" cls="spot" /><h3>Endoscopy and ERCP</h3><span className="more">
{"Read "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/gi-cancer-surgery/">
<Spot k="complex" cls="spot" /><h3>GI cancer surgery</h3><span className="more">
{"Read "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/thyroid-breast-surgery/">
<Spot k="thyroid" cls="spot" /><h3>Thyroid and breast</h3><span className="more">
{"Read "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/pregnancy-care/">
<Spot k="preg" cls="spot" /><h3>Pregnancy care</h3><span className="more">
{"Read "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/high-risk-pregnancy/">
<Spot k="baby" cls="spot" /><h3>High-risk pregnancy</h3><span className="more">
{"Read "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/fibroids-cysts-gynae-surgery/">
<Spot k="gyn" cls="spot" /><h3>Fibroids and cysts</h3><span className="more">
{"Read "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/help-to-conceive/">
<Spot k="fert" cls="spot" /><h3>Help to conceive</h3><span className="more">
{"Read "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
    </>
  );
}

// The trail Breadcrumbs renders; pageJsonLd mirrors it as BreadcrumbList.
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Patient guides" }];
