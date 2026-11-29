// Generated from resources/preview/dr-nivedita-singh.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
/* eslint-disable @next/next/no-img-element */
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { DOCTORS_FACTS, experienceLines } from "@/lib/site-config";
import { bookUrl } from "@/lib/whatsapp";
import { SITE } from "@/lib/site-config";
import { Scene } from "@/components/illustrations";
import Link from "next/link";
import RelatedGuides from "@/components/site/RelatedGuides";
import { Spot } from "@/components/illustrations";

export default function DrNiveditaSinghBody(): JSX.Element {
  return (
    <>
<section className="p-hero dr-hero">
<span className="blob" style={{ "width": "360px", "height": "360px", "background": "#E9A0A6", "left": "-60px", "top": "80px", "opacity": ".3" }} />{" "}<div className="wrap">
<div className="dr-photo wipe">
<img src="/images/doctors/dr-nivedita-singh.jpg" alt="Dr. Nivedita Singh" fetchPriority="high" width={1122} height={1402} />
        </div>{" "}<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Women's unit</span>{" "}<h1 style={{ "marginTop": "14px" }}>{"Dr. Nivedita "}<em>Singh</em>.</h1>{" "}<p className="lede">
{DOCTORS_FACTS[1].role.replace(/\.$/, ", and director of Healing Touch Hospital.") + " She looks after pregnancy and birth, gynaecology and fertility, and she is in the hospital round the clock for women in labour."}
          </p>{" "}<div className="keyfacts" data-cascade="80">
<div><small>Qualification</small>MBBS, GMC Chandigarh, 1996 · MD (Obstetrics and Gynaecology), PGIMS Rohtak, 2001</div>{" "}<div><small>Experience</small>{experienceLines(DOCTORS_FACTS[1]).join(" · ")}</div>{" "}<div><small>Registration</small>Punjab Medical Council No. 29621</div>{" "}<div><small>Languages</small>Punjabi, Hindi, English</div>
          </div>{" "}<div className="hero-ctas" style={{ "marginTop": "22px" }}>
<a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">
{"Book with Dr. Nivedita Singh "}<span className="end">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>{" "}<section className="sec-tight">
<div className="wrap split" style={{ "alignItems": "start" }}>
<div className="sec-head reveal rule-draw" style={{ "margin": "0" }}>
<span className="eyebrow">About</span><h2>{"Calm care, "}<em>start to finish</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="prose">
<p className="scrub" style={{ "fontFamily": "var(--display)", "fontSize": "clamp(24px,2.4vw,32px)", "lineHeight": "1.3", "color": "var(--ink)" }}>
A normal birth when it is safe, every step explained, and privacy always. Dr. Nivedita Singh sees each woman herself, from the first scan to the check-up after birth.
          </p>{" "}<p>
{"She studied medicine at Government Medical College, Chandigarh, and did her MD at PGIMS Rohtak. She was a consultant and head of her unit before Healing Touch opened " + "in " + SITE.founded.year + "."}
          </p>
        </div>
      </div>
    </section>{" "}<section className="band sheet hscroll" aria-label="Training and career">
<div className="h-pin">
<div className="wrap">
<div className="sec-head rule-draw reveal" style={{ "marginBottom": "28px" }}>
<span className="eyebrow">The path</span><h2>{"Training and "}<em>career</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
          </div>
        </div>{" "}<div className="h-row">
<div className="path-card">
<span className="yr" style={{ "fontSize": "40px" }}>MBBS</span><h3>Medicine</h3><p>Government Medical College, Chandigarh, 1996.</p>
          </div>{" "}<div className="path-card">
<span className="yr" style={{ "fontSize": "40px" }}>MD</span><h3>Postgraduate</h3><p>PGIMS Rohtak, Obstetrics and Gynaecology, 2001.</p>
          </div>{" "}<div className="path-card">
<span className="yr" style={{ "fontSize": "40px" }}>{"Before " + SITE.founded.year}</span><h3>Consultant</h3><p>Consultant and head of her unit.</p>
          </div>{" "}<div className="path-card">
<span className="yr">{SITE.founded.year}</span><h3>Healing Touch</h3><p>{"Director of the hospital from its opening in " + "May " + SITE.founded.year + "."}</p>
          </div>{" "}<div className="path-card">
<span className="yr" style={{ "fontSize": "40px" }}>Today</span><h3>Women's unit</h3><p>Pregnancy and birth, gynae surgery and fertility care.</p>
          </div>
        </div>{" "}<div className="h-bar"><i /></div>
      </div>
    </section>{" "}<section>
<div className="wrap split" style={{ "alignItems": "start" }}>
<div className="sec-head reveal rule-draw" style={{ "margin": "0", "position": "sticky", "top": "110px" }}>
<span className="eyebrow">How she works</span><h2>{"Three "}<em>promises</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span><div style={{ "width": "220px", "marginTop": "20px" }}><Scene name="preg" /></div>
        </div>{" "}<div className="principles" data-cascade="160">
<div>
<div>
<h3>A normal birth when it is safe</h3><p>
{"A "}<Link href="/services/pregnancy-care/">caesarean</Link>{" is advised only when it is the safer choice, and the reason is explained before you agree."}
              </p>
            </div>
          </div>{" "}<div><div><h3>Every step explained</h3><p>Each test, scan and treatment is explained before it is done, with time for your questions.</p></div></div>{" "}<div><div><h3>Privacy, always</h3><p>Your details are shared only with your permission.</p></div></div>
        </div>
      </div>
    </section>{" "}<section className="band sheet">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Conditions and services</span><h2>{"What she "}<em>treats</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="cards two" data-cascade="100">
<div className="card">
<h3>Pregnancy and birth</h3><div className="chips">
<span className="chip">Pregnancy check-ups</span><span className="chip">Normal delivery</span><span className="chip">Painless delivery</span><span className="chip">Caesarean section</span><span className="chip">High-risk pregnancy</span>
            </div>
          </div>{" "}<div className="card">
<h3>Gynaecology</h3><div className="chips">
<span className="chip">Heavy or painful periods</span><span className="chip">Fibroids</span><span className="chip">Ovarian cysts</span><span className="chip">Prolapse</span><span className="chip">Ectopic pregnancy</span><span className="chip">Hysterectomy</span>
            </div>
          </div>{" "}<div className="card">
<h3>Fertility</h3><div className="chips">
<span className="chip">Tests for both partners</span><span className="chip">Tube and womb tests</span><span className="chip">Ovulation treatment</span><span className="chip">IUI</span>
            </div>
          </div>{" "}<div className="card"><h3>Gynae cancer surgery</h3><p>Surgery for cancers of the womb and ovaries.</p></div>
        </div>
      </div>
    </section>{" "}<section className="sec-tight">
<div className="wrap split" style={{ "alignItems": "start" }}>
<div>
<div className="sec-head reveal rule-draw" style={{ "margin": "0" }}>
<span className="eyebrow">Your first visit</span><h2>{"A first visit with "}<em>Dr. Nivedita Singh</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span><p className="lede">What happens, in order. Most first visits take longer than later ones.</p>
          </div>{" "}<figure className="photo-c wipe" style={{ "marginBottom": "0" }}>
<img src="/images/doctors/dr-nivedita-consult.jpg" alt="Dr. Nivedita Singh talking with a patient in her consulting room" loading="lazy" style={{ "objectPosition": "50% 50%" }} width={1536} height={1024} /><figcaption>Every step explained before it is done.</figcaption>
          </figure>
        </div>{" "}<ol className="visit-steps" style={{ "--dc": "#8E2077" }} data-cascade="120">
<li><b>Your story</b><p>She asks about your periods, earlier pregnancies, your health and what worries you most.</p></li><li><b>Examination, with privacy</b><p>An examination only with your consent, with a female attendant present.</p></li><li><b>Tests and scans</b><p>Only the tests that will change the plan, explained before they are done.</p></li><li><b>A clear plan</b><p>What happens next, the visits ahead, and a number to call with any question.</p></li>
        </ol>
      </div>
    </section>{" "}<section className="">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Areas of care</span><h2>{"Care at every "}<em>stage</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="mini-facts four" data-cascade="100">
<div>
<small>Pregnancy</small><b>From the first visit to after birth</b><p>Check-ups, scans as advised, normal and painless delivery, and caesarean section when needed.</p>
          </div><div>
<small><Link href="/services/high-risk-pregnancy/">High-risk pregnancy</Link></small><b>Closer care</b><p>High blood pressure, diabetes, twins or problems in an earlier pregnancy.</p>
          </div><div>
<small>Gynaecology</small><b>Keyhole and open surgery</b><p><Link href="/services/fibroids-cysts-gynae-surgery/">Fibroids</Link>, ovarian cysts, prolapse and hysterectomy.</p>
          </div><div><small>Fertility</small><b>Help to conceive</b><p>Tests for both partners, tube and womb tests, and treatment explained step by step.</p></div>
        </div>
      </div>
    </section>{" "}<section className="band sheet ">
<div className="wrap split" style={{ "alignItems": "start" }}>
<div className="sec-head reveal rule-draw" style={{ "margin": "0" }}>
<span className="eyebrow">OPD</span><h2>{"When she sees "}<em>patients</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="opd-grid" data-cascade="110">
<div className="opd" style={{ "--dc": "#8E2077" }}>
<h3>Dr. Nivedita Singh</h3><div className="opd-week" aria-hidden="true">
<span data-day="Monday">Mon</span><span data-day="Tuesday">Tue</span><span data-day="Wednesday">Wed</span><span data-day="Thursday">Thu</span><span data-day="Friday">Fri</span><span data-day="Saturday">Sat</span><span data-day="Sunday">Sun</span>
            </div><ul><li data-days="0-6"><span>Every day</span><b>Open 24 hours</b></li></ul>
          </div>
        </div>
      </div>
    </section>{" "}<section>
<div className="wrap split" style={{ "alignItems": "start" }}>
<div className="sec-head reveal rule-draw" style={{ "margin": "0" }}>
<span className="eyebrow">Questions</span><h2>{"Asked about "}<em>Dr. Nivedita Singh</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="faq-list" data-cascade="80">
<details name="faq" open>
<summary>Is painless delivery available?</summary><p>Yes, an epidural can be given by an anaesthetist when it is safe for you.</p>
          </details><details name="faq">
<summary>Does she look after high-risk pregnancies?</summary><p>
Yes. High blood pressure, diabetes, twins and problems in an earlier pregnancy need closer care, with more frequent visits and a clear birth plan.
            </p>
          </details><details name="faq">
<summary>Can fibroids be removed without removing the womb?</summary><p>
Often, yes. Fibroids can be removed while keeping the womb (myomectomy). Whether it suits you depends on their size, number and your plans for pregnancy. She will explain the options.
            </p>
          </details><details name="faq">
<summary>Is my visit private?</summary><p>Yes. Your details are shared only with your permission, and examinations are done with your consent.</p>
          </details>
        </div>
      </div>
    </section>{" "}<RelatedGuides url="/doctors/dr-nivedita-singh/" />{" "}<section className="band sheet ">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Related</span><h2>{"Read "}<em>next</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="cards" data-cascade="100">
<Link className="card tilt" href="/services/pregnancy-care/">
<Spot k="preg" cls="spot" /><h3>Pregnancy care</h3><p>Visit by visit, birth and after.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/pregnancy-care/#painless">
<Spot k="heart" cls="spot" /><h3>Painless delivery</h3><p>How an epidural works in labour.</p><span className="more">
{"Read more "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/fibroids-cysts-gynae-surgery/">
<Spot k="gyn" cls="spot" /><h3>Fibroids and cysts</h3><p>When surgery is needed, and which kind.</p><span className="more">
{"See services "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>
        </div>
      </div>
    </section>{" "}<section>
<div className="wrap cta reveal">
<svg className="ecg" viewBox="0 0 520 60" aria-hidden="true">
<path pathLength="1" d="M0 34 H170 L184 34 L194 14 L206 54 L216 6 L228 46 L236 34 H330 L340 26 L350 34 H520" />
        </svg>{" "}<h2>{"Book with Dr. Nivedita "}<em>Singh</em>.</h2>{" "}<p className="lede">Bring any scans and reports. We will confirm a time on WhatsApp.</p>{" "}<div className="hero-ctas">
<a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">
{"Book a consultation "}<span className="end">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </a><a className="btn" href={"tel:"+SITE.phones[0].tel}>{"Call " + SITE.phones[0].label}</a>
        </div>
      </div>
    </section>
    </>
  );
}

// The trail Breadcrumbs renders; pageJsonLd mirrors it as BreadcrumbList.
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Doctors", href: "/doctors/" }, { label: "Dr. Nivedita Singh" }];
