// Generated from resources/preview/help-to-conceive.html by scripts/convert-pages.mjs.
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

export default function HelpToConceiveBody(): JSX.Element {
  return (
    <>
<section className="p-hero">
<span className="blob" style={{ "width": "340px", "height": "340px", "background": "#F6C200", "right": "4%", "top": "20px", "opacity": ".22" }} />{" "}<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Women's unit · Fertility</span>{" "}<h1 style={{ "marginTop": "14px" }}>{"Help to "}<em>conceive</em>.</h1>{" "}<p className="lede">
If you have been trying for a baby for a year, or six months if you are over 35, it is worth getting checked. Dr. Nivedita Singh checks both partners together, explains each step, and starts with the simplest treatment that fits. In Punjabi, the problem is often called bacche na hone ki samasya.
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
<Image src="/images/services/couple-hands-chai.jpg" alt="A couple holding hands across a table, two cups of chai beside them" fill sizes="(min-width: 900px) 520px, 100vw" priority style={{ objectPosition: "50% 50%" }} /><div className="hero-chip"><Spot k="fert" cls="spot" /><span><small>Inside</small>Both partners, checked together</span></div>
        </div>
      </div>
    </section>{" "}<section className="sec-tight" style={{ "paddingTop": "0" }}>
<div className="wrap doc-grid">
<nav className="toc" aria-label="On this page">
<b>On this page</b><a href="#what">What can get in the way?</a><a href="#who">When to get checked</a><a href="#tests">First visit and tests</a><a href="#options">Your options</a><a href="#cycle">A treatment cycle</a><a href="#prepare">How to prepare</a><a href="#urgent">When it is urgent</a><a href="#faq">Questions</a><a href="#doctor">Your doctor</a>
        </nav>{" "}<article className="prose">
<p className="answer">
<b>Quick answer:</b>{" Trouble conceiving is common, and the cause can lie with either partner, or both. A check-up for both partners, with tests of the tubes and womb, finds a cause for many couples, and treatment from medicines to IUI helps many conceive."}
          </p>{" "}<h2 id="what" className="reveal">What can make it hard to conceive?</h2>{" "}<p>
Each month an ovary releases an egg, which travels down a tube. If it meets sperm in the tube, it can be fertilised and settle in the womb. A problem at any of these steps, in either partner, can make it harder.
          </p>{" "}<figure className="ill-fig reveal">
<CardIll k="fert" /><figcaption>The womb, both tubes and ovaries, with an egg in the tube. Simplified drawing.</figcaption>
          </figure>{" "}<div className="mini-facts" data-cascade="100">
<div>
<small>For her</small><b>Eggs, tubes, womb</b><p>
{"Irregular or no egg release (for example with PCOS or "}<Link href="/services/thyroid-breast-surgery/">thyroid</Link>{" problems), blocked tubes, or fibroids and polyps in the womb."}
              </p>
            </div><div><small>For him</small><b>Sperm</b><p>A low sperm count, or sperm that do not move well. A simple semen test checks this.</p></div><div><small>For both</small><b>Age and habits</b><p>Age, weight, smoking, alcohol and the timing of intercourse all play a part.</p></div>
          </div>{" "}<h2 id="who" className="reveal">When to get checked</h2>{" "}<ul data-cascade="70">
<li>You have been trying for a year, or six months if she is over 35.</li><li>Periods are irregular or absent.</li><li>Known PCOS, endometriosis, an earlier pelvic infection or surgery.</li><li>Two or more miscarriages.</li><li>A known sperm problem, or an earlier operation on the testes.</li>
          </ul>{" "}<h2 id="tests" className="reveal">The first visit and tests</h2>{" "}<ol className="timeline-v" data-cascade="140">
<li><b>First visit, together</b>Dr. Nivedita Singh talks with both of you about your health, periods and how long you have been trying.</li><li><b>Tests for her</b>Blood tests for hormones, an ultrasound of the womb and ovaries, and a tube test to check the tubes are open.</li><li><b>Test for him</b>A semen analysis. Refrain from ejaculation for 2 to 5 days before the test.</li><li><b>Your plan</b>What the results mean, and the simplest next step that fits.</li>
          </ol>{" "}<figure className="photo-c wipe">
<img src="/images/services/couple-walk.jpg" alt="A couple walking side by side along a path in a park in the morning" loading="lazy" style={{ "objectPosition": "50% 45%" }} width={1586} height={992} /><figcaption>You are checked together, as a couple.</figcaption>
          </figure>{" "}<h2 id="options" className="reveal">Your options</h2>{" "}<div className="opts-list" data-cascade="110">
<div className="opt-row">
<div className="opt-h"><small>Step 1</small><b>Timing and lifestyle</b></div><dl>
<div><dt>Who it suits</dt><dd>Couples with normal tests, or a short time trying.</dd></div><div><dt>What it involves</dt><dd>Finding the fertile days, a healthy weight, folic acid, and stopping smoking.</dd></div><div><dt>How long</dt><dd>Usually a few months, with a review.</dd></div>
              </dl>
            </div><div className="opt-row">
<div className="opt-h"><small>Step 2</small><b>Help with egg release</b></div><dl>
<div><dt>Who it suits</dt><dd>Irregular or absent ovulation, for example with PCOS.</dd></div><div><dt>What it involves</dt><dd>Tablets or injections to help an egg grow and release, with scans to track it.</dd></div><div><dt>How long</dt><dd>A few cycles, with a check-in each month.</dd></div>
              </dl>
            </div><div className="opt-row">
<div className="opt-h"><small>Step 3</small><b>IUI</b></div><dl>
<div><dt>Who it suits</dt><dd>Mild sperm problems, unexplained infertility, or when step 2 has not worked.</dd></div><div><dt>What it involves</dt><dd>Washed sperm are placed in the womb with a thin tube at the time of ovulation.</dd></div><div><dt>How long</dt><dd>A short, simple procedure. A pregnancy test about two weeks later.</dd></div>
              </dl>
            </div>
          </div>{" "}<p>If IVF is the right next step, Dr. Nivedita Singh explains what it involves and where it is done.</p>{" "}<h2 id="cycle" className="reveal">A treatment cycle</h2>{" "}<ol className="recover" data-cascade="120">
<li><small>Day 2 or 3</small><b>Start</b><p>A scan and the start of tablets or injections, if needed.</p></li><li><small>Days 10 to 14</small><b>Tracking</b><p>Scans show the egg growing, to time the next step.</p></li><li><small>Ovulation</small><b>The right time</b><p>Intercourse is timed, or IUI is done, around the release of the egg.</p></li><li><small>Two weeks later</small><b>The test</b><p>A pregnancy test. If it is negative, the plan for the next cycle.</p></li>
          </ol>{" "}<h2 id="prepare" className="reveal">How to prepare</h2>{" "}<div className="chk-grid" data-cascade="110">
<div className="chk">
<b>Bring with you</b><ul>
<li>Dates of your last three periods</li><li>All earlier tests, scans and treatment records</li><li>Earlier semen reports, if any</li><li>A list of medicines for both of you</li>
              </ul>
            </div><div className="chk">
<b>Good for both</b><ul>
<li>Folic acid for her, starting now</li><li>A healthy weight and daily walks</li><li>No smoking or alcohol</li><li>Regular intercourse, two to three times a week</li>
              </ul>
            </div>
          </div>{" "}<p className="muted" style={{ "fontSize": "16px" }}>
Sex determination and sex selection are not done at this centre. They are punishable under the PC&PNDT Act, 1994.
          </p>{" "}<div className="urgent" id="urgent">
<h3>
<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
<path d="M12 3l10 18H2z" /><path d="M12 10v5M12 18v.5" />
              </svg>When to see a doctor urgently
            </h3>{" "}<ul>
<li>Severe pain or swelling of the belly during treatment</li><li>Pain low in the belly or bleeding with a positive pregnancy test</li><li>Feeling faint, or pain in the shoulder tip, in early pregnancy</li><li>Shortness of breath with a swollen belly during treatment</li>
            </ul>{" "}<p style={{ "margin": "0" }}>{"In an emergency, call "}<b>108</b>{" or "}<b>112</b>, or come to the hospital.</p>
          </div>{" "}<h2 id="faq" className="reveal">Questions</h2>{" "}<div className="faq-list">
<details name="faq" open>
<summary>Is it usually the woman's problem?</summary><p>
No. In couples who have trouble conceiving, the cause is found in the man about as often as in the woman, and sometimes in both or in neither. That is why both partners are checked from the first visit.
              </p>
            </details><details name="faq">
<summary>Is the tube test painful?</summary><p>
Most women feel cramps like period pain for a few minutes. Taking a pain tablet an hour before helps. The test shows whether the tubes are open, and it is done just after a period, before ovulation.
              </p>
            </details><details name="faq">
<summary>How many IUI cycles should we try?</summary><p>
Usually a few cycles, as most IUI pregnancies happen in the first three or four attempts. If it has not worked by then, the doctor talks with you about the next step.
              </p>
            </details><details name="faq">
<summary>Does age matter?</summary><p>
Yes, especially for women. Fertility falls slowly from the early thirties and faster after 35. That is why women over 35 are advised to get checked after six months of trying, not a year.
              </p>
            </details><details name="faq">
<summary>Are PCOS and thyroid problems treatable?</summary><p>
Yes. Weight loss, thyroid tablets and medicines to help egg release work for many women with PCOS or thyroid problems. The doctor treats these first, before moving to other steps.
              </p>
            </details><details name="faq">
<summary>Is our information kept private?</summary><p>Yes. Your tests, treatment and records are shared only with your permission.</p>
            </details>{" "}<details name="faq">
<summary>What does the consultation cost?</summary><p>The consultation fee is shared at the time of booking. Call or WhatsApp and we will tell you before you confirm a time.</p>
            </details>{" "}<details name="faq">
<summary>How much does fertility treatment cost?</summary><p>The cost depends on the tests and treatment you need. A written estimate is given before treatment starts.</p>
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
          </div>{" "}<h2 id="refs" className="reveal">References</h2>{" "}<ul className="refs reveal"><li>NICE guideline NG156, Fertility problems: assessment and treatment (2013)</li></ul>{" "}<p className="muted reveal" style={{ "fontSize": "14px" }}>
{"Content is reviewed against our "}<Link href="/editorial-policy/">editorial and medical review policy</Link>.
          </p>
        </article>{" "}<aside className="aside-card reveal">
<span className="eyebrow">Women's unit</span>{" "}<h3>{"Talk to Dr. Nivedita "}<em>Singh</em>.</h3>{" "}<p>Come together, and bring every earlier report. We will confirm a time on WhatsApp.</p>{" "}<a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">Book on WhatsApp</a>{" "}<a className="btn" href={"tel:"+SITE.phones[0].tel}>Call the hospital</a>{" "}<div className="status"><span className="dot" /><strong>Open now</strong><span>Open 24 hours</span></div>
        </aside>
      </div>
    </section>{" "}<RelatedGuides url="/services/help-to-conceive/" />{" "}<section className="band sheet">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Related</span><h2>{"Also in the "}<em>women's unit</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="cards" data-cascade="100">
<Link className="card tilt" href="/services/fibroids-cysts-gynae-surgery/">
<Spot k="gyn" cls="spot" /><h3>Fibroids and cysts</h3><p>When they affect fertility, and treatment.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/pregnancy-care/">
<Spot k="preg" cls="spot" /><h3>Pregnancy care</h3><p>From the first visit to after birth.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/doctors/dr-nivedita-singh/">
<Spot k="heart" cls="spot" /><h3>Dr. Nivedita Singh</h3><p>{DOCTORS_FACTS[1].role}</p><span className="more">
{"Meet the doctor "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
    </>
  );
}

// The trail Breadcrumbs renders; pageJsonLd mirrors it as BreadcrumbList.
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: "Help to conceive" }];
