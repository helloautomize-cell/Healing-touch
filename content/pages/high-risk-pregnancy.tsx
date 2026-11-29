// Generated from resources/preview/high-risk-pregnancy.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
/* eslint-disable @next/next/no-img-element */
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { bookUrl } from "@/lib/whatsapp";
import { SITE } from "@/lib/site-config";
import Image from "next/image";
import { Spot } from "@/components/illustrations";
import { CardIll } from "@/components/illustrations";
import Link from "next/link";
import RelatedGuides from "@/components/site/RelatedGuides";
import { DOCTORS_FACTS, experienceLines } from "@/lib/site-config";

export default function HighRiskPregnancyBody(): JSX.Element {
  return (
    <>
<section className="p-hero">
<span className="blob" style={{ "width": "340px", "height": "340px", "background": "#49AE6E", "right": "4%", "top": "20px", "opacity": ".22" }} />{" "}<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Women's unit · Pregnancy</span>{" "}<h1 style={{ "marginTop": "14px" }}>{"High-risk "}<em>pregnancy</em>.</h1>{" "}<p className="lede">
High blood pressure, diabetes, twins or a problem in an earlier pregnancy can mean you need closer care. Dr. Nivedita Singh plans the extra checks with you, watches mother and baby closely, and plans the birth ahead of time.
          </p>{" "}<div className="hero-ctas">
<a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">
{"Book with Dr. Nivedita Singh "}<span className="end">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </a><a className="btn" href={"tel:"+SITE.phones[0].tel}>
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>Call
            </a>
          </div>
        </div>{" "}<div className="hero-pic">
<Image src="/images/services/high-risk-sugar-check.jpg" alt="A nurse checks the blood sugar of a pregnant woman seated in a clinic chair" fill sizes="(min-width: 900px) 520px, 100vw" priority style={{ objectPosition: "50% 40%" }} /><div className="hero-chip"><Spot k="baby" cls="spot" /><span><small>Inside</small>Closer care when needed</span></div>
        </div>
      </div>
    </section>{" "}<section className="sec-tight" style={{ "paddingTop": "0" }}>
<div className="wrap doc-grid">
<nav className="toc" aria-label="On this page">
<b>On this page</b><a href="#what">What makes it high-risk?</a><a href="#who">Who needs closer care</a><a href="#care">What closer care involves</a><a href="#birth">Planning the birth</a><a href="#prepare">How to prepare</a><a href="#after">After the birth</a><a href="#urgent">When it is urgent</a><a href="#faq">Questions</a><a href="#doctor">Your doctor</a>
        </nav>{" "}<article className="prose">
<p className="answer">
<b>Quick answer:</b>{" A high-risk pregnancy is one where the mother or the baby needs closer watching. Most high-risk pregnancies end with a healthy mother and baby. The key is more frequent checks, a clear plan for the birth, and knowing the warning signs."}
          </p>{" "}<h2 id="what" className="reveal">What makes a pregnancy high-risk?</h2>{" "}<p>
The label does not mean something will go wrong. It means a health problem, before or during pregnancy, makes extra checks worthwhile. Many women move out of the high-risk group once a problem is controlled.
          </p>{" "}<figure className="ill-fig reveal"><CardIll k="preg" /><figcaption>The womb and baby in later pregnancy. Simplified drawing.</figcaption></figure>{" "}<div className="mini-facts" data-cascade="100">
<div>
<small>Mother's health</small><b>Before pregnancy</b><p>
{"High blood pressure, diabetes, "}<Link href="/services/thyroid-breast-surgery/">thyroid</Link>{" problems, anaemia, heart or kidney disease, or epilepsy."}
              </p>
            </div><div>
<small>This pregnancy</small><b>Arising now</b><p>Pregnancy diabetes, high blood pressure or pre-eclampsia, twins, low-lying placenta, or a baby who is small for dates.</p>
            </div><div>
<small>Past pregnancies</small><b>History</b><p>{"An earlier "}<Link href="/services/pregnancy-care/">caesarean</Link>, miscarriages, a premature birth, or a stillbirth.</p>
            </div>
          </div>{" "}<h2 id="who" className="reveal">Who needs closer care</h2>{" "}<ul data-cascade="70">
<li>You had high blood pressure, diabetes or thyroid problems before pregnancy.</li><li>Your blood pressure or sugar is high in this pregnancy.</li><li>You are carrying twins or more.</li><li>You had a caesarean, a premature baby or two or more miscarriages before.</li><li>You are under 18 or over 35, or this pregnancy came after fertility treatment.</li><li>Your scan shows the baby is growing slowly or the placenta is low.</li>
          </ul>{" "}<p>
If you are not sure whether this applies to you, ask at your first visit. Dr. Nivedita Singh will tell you, and explain what changes in your care.
          </p>{" "}<h2 id="care" className="reveal">What closer care involves</h2>{" "}<div className="opts-list" data-cascade="110">
<div className="opt-row">
<div className="opt-h"><small>More often</small><b>Extra visits</b></div><dl>
<div><dt>Who it suits</dt><dd>Every woman in the high-risk group.</dd></div><div><dt>What it involves</dt><dd>Visits every two to three weeks, or weekly near the end, instead of monthly.</dd></div><div><dt>What you get</dt><dd>A visit schedule is written on your card.</dd></div>
              </dl>
            </div><div className="opt-row">
<div className="opt-h"><small>At home</small><b>Checks you do</b></div><dl>
<div><dt>Who it suits</dt><dd>High blood pressure and diabetes.</dd></div><div><dt>What it involves</dt><dd>Home blood pressure or sugar readings, written in a small diary you bring to each visit.</dd></div><div><dt>What you get</dt><dd>You learn what readings mean you should call.</dd></div>
              </dl>
            </div><div className="opt-row">
<div className="opt-h"><small>Scans and tests</small><b>Watching the baby</b></div><dl>
<div><dt>Who it suits</dt><dd>Twins, slow growth, high blood pressure, or a past loss.</dd></div><div><dt>What it involves</dt><dd>Growth scans, Doppler scans of blood flow, and monitoring of the baby's heartbeat.</dd></div><div><dt>What you get</dt><dd>Results are explained at the same visit.</dd></div>
              </dl>
            </div>
          </div>{" "}<figure className="photo-c wipe">
<img src="/images/services/bp-diary.jpg" alt="A pregnant woman writing her blood pressure reading in a small diary beside a home monitor" loading="lazy" style={{ "objectPosition": "50% 50%" }} width={1671} height={941} /><figcaption>Home readings help us adjust your care early.</figcaption>
          </figure>{" "}<h2 id="birth" className="reveal">Planning the birth</h2>{" "}<ol className="timeline-v" data-cascade="140">
<li><b>From mid-pregnancy</b>Dr. Nivedita Singh talks with you about the safest timing and place for the birth.</li><li>
<b>Normal birth or caesarean</b>Many high-risk mothers have a normal delivery. A planned caesarean is advised only when it is safer for you or the baby.
            </li><li><b>Birth after a caesarean</b>A normal birth after an earlier caesarean is possible for some women, with close monitoring.</li><li><b>Care for the newborn</b>If the baby may need special care after birth, the plan for that is agreed in advance.</li>
          </ol>{" "}<h2 id="prepare" className="reveal">How to prepare</h2>{" "}<div className="chk-grid" data-cascade="110">
<div className="chk">
<b>Bring to every visit</b><ul>
<li>Your pregnancy card and all scan reports</li><li>Your home blood pressure or sugar diary</li><li>A list of every medicine you take</li><li>Reports from earlier pregnancies</li>
              </ul>
            </div><div className="chk">
<b>Every day</b><ul>
<li>Take your medicines at the same time</li><li>Eat regular meals, with less sugar and fried food</li><li>Walk if the doctor says it is safe</li><li>From 28 weeks, notice the baby's movements each day</li>
              </ul>
            </div>
          </div>{" "}<h2 id="after" className="reveal">After the birth</h2>{" "}<ol className="recover" data-cascade="120">
<li>
<small>The first days</small><b>Watching you both</b><p>Blood pressure and sugar are checked often, because they can change quickly after birth.</p>
            </li><li><small>Medicines</small><b>Adjusted</b><p>Many women need less medicine, or none, after the birth. Do not stop any tablet on your own.</p></li><li><small>Six weeks</small><b>Your check-up</b><p>A check of your blood pressure, sugar and healing, and advice for a future pregnancy.</p></li><li>
<small>Longer term</small><b>Your health</b><p>Pregnancy diabetes or high blood pressure raise the chance of these later in life, so yearly checks help.</p>
            </li>
          </ol>{" "}<div className="urgent" id="urgent">
<h3>
<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
<path d="M12 3l10 18H2z" /><path d="M12 10v5M12 18v.5" />
              </svg>When to come to the hospital at once
            </h3>{" "}<ul>
<li>Bleeding from the vagina, or fluid leaking</li><li>A severe headache, blurred vision or flashing lights</li><li>Sudden swelling of the face, hands or feet</li><li>Pain high in the belly, under the ribs</li><li>The baby moving less than usual, or not at all</li><li>Fits, fainting or trouble breathing</li>
            </ul>{" "}<p style={{ "margin": "0" }}>{"In an emergency, call "}<b>108</b>{" or "}<b>112</b>, or come to the hospital.</p>
          </div>{" "}<p className="muted" style={{ "fontSize": "16px" }}>
Sex determination and sex selection are not done at this centre. They are punishable under the PC&PNDT Act, 1994.
          </p>{" "}<h2 id="faq" className="reveal">Questions</h2>{" "}<div className="faq-list">
<details name="faq" open>
<summary>Does high risk mean I will need a caesarean?</summary><p>
No. Many women in the high-risk group have a normal delivery. A caesarean is advised only when it is safer for you or the baby, and Dr. Nivedita Singh explains the reason if she advises one.
              </p>
            </details><details name="faq">
<summary>Is pregnancy diabetes harmful to my baby?</summary><p>
When sugar is well controlled, most babies are born healthy. High sugar can make the baby grow large and cause problems at birth. Diet, walking and, if needed, medicines or insulin keep it in range.
              </p>
            </details><details name="faq">
<summary>Are blood pressure tablets safe in pregnancy?</summary><p>
Some are, and some are not. The doctor chooses tablets that are known to be safe for the baby. If you already take blood pressure tablets, tell the doctor early, as some need changing before or during pregnancy.
              </p>
            </details><details name="faq">
<summary>What is pre-eclampsia?</summary><p>
A condition in which blood pressure rises and protein leaks into the urine, usually after 20 weeks. It can become serious for mother and baby, which is why blood pressure and urine are checked at every visit.
              </p>
            </details><details name="faq">
<summary>How do I count the baby's movements?</summary><p>
From about 28 weeks, notice the baby's usual pattern of kicks and rolls each day. There is no fixed number. What matters is a change. If the baby moves less than usual, come to the hospital that day.
              </p>
            </details><details name="faq">
<summary>Can I plan another pregnancy after a high-risk one?</summary><p>
Yes. Talk to the doctor before trying, so that blood pressure, sugar and thyroid can be checked and medicines adjusted first. Folic acid from three months before conception is advised.
              </p>
            </details>{" "}<details name="faq">
<summary>What does the consultation cost?</summary><p>The consultation fee is shared at the time of booking. Call or WhatsApp and we will tell you before you confirm a time.</p>
            </details>{" "}<details name="faq">
<summary>How much does delivery cost?</summary><p>The cost depends on the type of delivery. A written estimate is given before admission.</p>
            </details>
          </div>{" "}<h2 id="doctor" className="reveal">Your doctor</h2>{" "}<div className="your-dr reveal" style={{ "--dc": "#8E2077" }}>
<div className="your-dr-img">
<img src="/images/doctors/dr-nivedita-singh.jpg" alt="Dr. Nivedita Singh" loading="lazy" width={1122} height={1402} />
            </div><div>
<span className="eyebrow">Women's unit</span><h3>Dr. Nivedita Singh</h3><p>{DOCTORS_FACTS[1].role.replace(/\.$/, ", director of Healing Touch Hospital.")}</p><ul>
<li><span>Experience</span>{experienceLines(DOCTORS_FACTS[1]).join(" · ")}</li><li><span>Qualification</span>MBBS, GMC Chandigarh, 1996 · MD (Obstetrics and Gynaecology), PGIMS Rohtak, 2001</li><li><span>At Healing Touch</span>{"Since " + SITE.founded.year}</li><li><span>Registration</span>Punjab Medical Council No. 29621</li>
              </ul><Link className="link" href="/doctors/dr-nivedita-singh/">Full profile</Link>
            </div>
          </div>{" "}<div className="reviewer">
<img src="/images/doctors/dr-nivedita-singh.jpg" alt="" loading="lazy" width={1122} height={1402} /><div><b>{DOCTORS_FACTS[1].reviewLine}</b><small>Published November 2026 · Last updated November 2026 · Last reviewed November 2026</small></div>
          </div>{" "}<h2 id="refs" className="reveal">References</h2>{" "}<ul className="refs reveal">
<li>NICE guideline NG133, Hypertension in pregnancy: diagnosis and management (2019)</li>{" "}<li>WHO recommendations on antenatal care for a positive pregnancy experience (2016)</li>
          </ul>{" "}<p className="muted reveal" style={{ "fontSize": "14px" }}>
{"Content is reviewed against our "}<Link href="/editorial-policy/">editorial and medical review policy</Link>.
          </p>
        </article>{" "}<aside className="aside-card reveal">
<span className="eyebrow">Women's unit</span>{" "}<h3>{"Talk to Dr. Nivedita "}<em>Singh</em>.</h3>{" "}<p>Bring your pregnancy card and every earlier report. We will confirm a time on WhatsApp.</p>{" "}<a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">Book on WhatsApp</a>{" "}<a className="btn" href={"tel:"+SITE.phones[0].tel}>Call the hospital</a>{" "}<div className="status"><span className="dot" /><strong>Open now</strong><span>Open 24 hours</span></div>
        </aside>
      </div>
    </section>{" "}<RelatedGuides url="/services/high-risk-pregnancy/" />{" "}<section className="band sheet">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Related</span><h2>{"Also in the "}<em>women's unit</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="cards" data-cascade="100">
<Link className="card tilt" href="/services/pregnancy-care/">
<Spot k="preg" cls="spot" /><h3>Pregnancy care</h3><p>From the first visit to after birth.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/pregnancy-care/#painless">
<Spot k="heart" cls="spot" /><h3>Painless delivery</h3><p>How an epidural works in labour.</p><span className="more">
{"Read more "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/help-to-conceive/">
<Spot k="fert" cls="spot" /><h3>Help to conceive</h3><p>Tests for both partners, step by step.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
    </>
  );
}

// The trail Breadcrumbs renders; pageJsonLd mirrors it as BreadcrumbList.
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: "High-risk pregnancy" }];
