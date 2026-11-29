// Generated from resources/preview/gi-cancer-surgery.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
/* eslint-disable @next/next/no-img-element */
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import Link from "next/link";
import RelatedGuides from "@/components/site/RelatedGuides";
import { bookUrl } from "@/lib/whatsapp";
import { SITE } from "@/lib/site-config";
import Image from "next/image";
import { Spot } from "@/components/illustrations";
import { CardIll } from "@/components/illustrations";
import { DOCTORS_FACTS, experienceLines } from "@/lib/site-config";

export default function GiCancerSurgeryBody(): JSX.Element {
  return (
    <>
<section className="p-hero">
<span className="blob" style={{ "width": "340px", "height": "340px", "background": "#0A7CC2", "right": "4%", "top": "20px", "opacity": ".22" }} />{" "}<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Gut unit · Complex care</span>{" "}<h1 style={{ "marginTop": "14px" }}>{"GI cancer and repeat "}<em>surgery</em>.</h1>{" "}<p className="lede">
{"Surgery for cancers of the food pipe, stomach, liver, pancreas and bowel, and care for problems after an earlier operation, such as bile leaks and bowel "}<Link href="/services/piles-fissure-fistula/">fistula</Link>s. Dr. Kanwal Jeet Singh plans each operation with the patient and family.
          </p>{" "}<div className="hero-ctas">
<a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">
{"Book with Dr. Kanwal Jeet Singh "}<span className="end">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </a><a className="btn" href={"tel:"+SITE.phones[0].tel}>
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>Call
            </a>
          </div>
        </div>{" "}<div className="hero-pic">
<Image src="/images/services/couple-scan-review.jpg" alt="An older couple going through scan reports with their surgeon" fill sizes="(min-width: 900px) 520px, 100vw" priority style={{ objectPosition: "58% 40%" }} /><div className="hero-chip"><Spot k="complex" cls="spot" /><span><small>Inside</small>Complex and second-opinion care</span></div>
        </div>
      </div>
    </section>{" "}<section className="sec-tight" style={{ "paddingTop": "0" }}>
<div className="wrap doc-grid">
<nav className="toc" aria-label="On this page">
<b>On this page</b><a href="#what">What does it cover?</a><a href="#who">Who should come in</a><a href="#plan">How a plan is made</a><a href="#options">Kinds of treatment</a><a href="#visit">At the hospital</a><a href="#prepare">How to prepare</a><a href="#recovery">Recovery</a><a href="#urgent">When it is urgent</a><a href="#faq">Questions</a><a href="#doctor">Your surgeon</a>
        </nav>{" "}<article className="prose">
<p className="answer">
<b>Quick answer:</b>{" A cancer diagnosis, or a problem after an earlier operation, is frightening. The first step is a calm visit with all your reports, so the doctor can explain what they show, what the choices are, and what each one involves."}
          </p>{" "}<h2 id="what" className="reveal">What does this care cover?</h2>{" "}<figure className="ill-fig reveal">
<CardIll k="complex" /><figcaption>The digestive organs: food pipe, stomach, liver, pancreas and bowel. Simplified drawing.</figcaption>
          </figure>{" "}<div className="mini-facts" data-cascade="100">
<div>
<small>Cancer surgery</small><b>From food pipe to bowel</b><p>Operations for cancers of the food pipe, stomach, liver, gallbladder, pancreas, colon and rectum.</p>
            </div><div>
<small>After surgery elsewhere</small><b>Repeat and repair surgery</b><p>{"Bile duct injury, leaks, bowel fistulas and repeat "}<Link href="/services/hernia-repair/">hernia</Link>s after an earlier operation.</p>
            </div><div>
<small>Second opinion</small><b>A fresh look</b><p>If you have been told you need major surgery, you are welcome to bring your reports and ask.</p>
            </div>
          </div>{" "}<h2 id="who" className="reveal">Who should come in</h2>{" "}<ul data-cascade="70">
<li>A scan or biopsy that shows a cancer of the digestive system.</li><li>You have been advised major gut surgery and want a second opinion.</li><li>Jaundice, a leak or a fistula after an earlier operation.</li><li>Trouble swallowing, weight loss, blood in the stool or jaundice that has not been explained.</li>
          </ul>{" "}<h2 id="plan" className="reveal">How a plan is made</h2>{" "}<ol className="recover" data-cascade="120">
<li><b>Your reports, read</b><p>Every scan, biopsy and operation note is read before anything new is ordered.</p></li><li>
<b>Tests that stage it</b><p>
{"CT scans, "}<Link href="/services/endoscopy-colonoscopy-ercp/">endoscopy</Link>{" and biopsy show where the disease is and how far it has spread."}
              </p>
            </li><li><b>Your choices</b><p>The options, the risks and the recovery, talked through with you and your family.</p></li><li><b>Joined-up care</b><p>If chemotherapy or radiotherapy is part of the plan, it is arranged with a cancer centre.</p></li>
          </ol>{" "}<h2 id="options" className="reveal">The kinds of treatment</h2>{" "}<div className="opts-list" data-cascade="110">
<div className="opt-row">
<div className="opt-h"><small>Path A</small><b>Surgery first</b></div><dl>
<div><dt>Who it suits</dt><dd>Cancers found early, and many problems after earlier surgery.</dd></div><div><dt>What it involves</dt><dd>An operation to remove the diseased part, or to repair a leak or injury.</dd></div><div><dt>Recovery</dt><dd>High-care watch at first, then the ward. A longer stay than routine surgery.</dd></div>
              </dl>
            </div><div className="opt-row">
<div className="opt-h"><small>Path B</small><b>Treatment before surgery</b></div><dl>
<div><dt>Who it suits</dt><dd>Some cancers of the food pipe, stomach, pancreas and rectum.</dd></div><div><dt>What it involves</dt><dd>Chemotherapy or radiotherapy first to shrink the cancer, then surgery.</dd></div><div><dt>Recovery</dt><dd>Planned over weeks. The doctor explains each stage.</dd></div>
              </dl>
            </div><div className="opt-row">
<div className="opt-h"><small>Path C</small><b>Care for comfort</b></div><dl>
<div><dt>Who it suits</dt><dd>When surgery to remove the cancer is not possible or not wise.</dd></div><div><dt>What it involves</dt><dd>Relief of symptoms, such as a stent for jaundice or a blocked food pipe.</dd></div><div><dt>Recovery</dt><dd>Often a short stay. The aim is to eat and feel better.</dd></div>
              </dl>
            </div>
          </div>{" "}<figure className="photo-c wipe">
<img src="/images/services/ct-review-family.jpg" alt="A surgeon goes through CT scan pictures while the patient and a family member hold hands" loading="lazy" style={{ "objectPosition": "50% 50%" }} width={1536} height={1024} /><figcaption>The plan is made with you and your family.</figcaption>
          </figure>{" "}<h2 id="visit" className="reveal">At the hospital</h2>{" "}<ol className="timeline-v" data-cascade="140">
<li><b>Consultation</b>Come with your family and every report. The first visit is long, and questions are welcome.</li><li><b>Before surgery</b>Fitness checks, a nutrition plan, and written consent after the risks are explained.</li><li><b>Surgery and high care</b>After a major operation you are watched closely in the high-care room, with monitors at the bed.</li><li><b>Ward and home</b>Eating and walking again step by step, then home with a clear follow-up plan.</li>
          </ol>{" "}<figure className="photo-c wipe">
<img src="/images/clinic/high-care-room.jpg" alt="The high-care room at Healing Touch with monitors and a ventilator" loading="lazy" style={{ "objectPosition": "50% 50%" }} width={1400} height={933} /><figcaption>The high-care room, for close watch after major surgery.</figcaption>
          </figure>{" "}<h2 id="prepare" className="reveal">How to prepare</h2>{" "}<div className="chk-grid" data-cascade="110">
<div className="chk">
<b>Bring with you</b><ul>
<li>All scan films and CDs, biopsy and blood reports</li><li>Notes and discharge papers from any earlier operation</li><li>A list of all your medicines</li><li>A family member who will help with decisions</li>
              </ul>
            </div><div className="chk">
<b>Before surgery</b><ul>
<li>Eat well, with protein at every meal</li><li>Stop smoking and alcohol now</li><li>Walk every day to build strength</li><li>Write down your questions for the doctor</li>
              </ul>
            </div>
          </div>{" "}<h2 id="recovery" className="reveal">Recovery</h2>{" "}<ol className="recover" data-cascade="120">
<li><small>The first days</small><b>Close watch</b><p>Monitors, pain relief and breathing exercises in the high-care room.</p></li><li><small>Eating again</small><b>Step by step</b><p>Sips, then liquids, then soft food, as the gut recovers.</p></li><li><small>Going home</small><b>A written plan</b><p>Your medicines, wound care, diet and the date of your first check-up.</p></li><li><small>The report</small><b>What was found</b><p>The biopsy report of the removed tissue is explained, with any next treatment.</p></li>
          </ol>{" "}<figure className="photo-c wipe">
<img src="/images/services/surgical-team.jpg" alt="A surgical team in caps and gowns at an operating table, seen from behind" loading="lazy" style={{ "objectPosition": "50% 50%" }} width={1672} height={941} /><figcaption>Major surgery is planned in detail beforehand.</figcaption>
          </figure>{" "}<div className="urgent" id="urgent">
<h3>
<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
<path d="M12 3l10 18H2z" /><path d="M12 10v5M12 18v.5" />
              </svg>When to see a doctor urgently
            </h3>{" "}<ul>
<li>Vomiting blood, or black stools</li><li>Jaundice with fever and shivering</li><li>Severe belly pain or a swollen belly</li><li>After surgery: fever, wound discharge or a sudden change in what drains</li>
            </ul>{" "}<p style={{ "margin": "0" }}>{"In an emergency, call "}<b>108</b>{" or "}<b>112</b>, or come to the hospital.</p>
          </div>{" "}<h2 id="faq" className="reveal">Questions</h2>{" "}<div className="faq-list">
<details name="faq" open>
<summary>Should I get a second opinion?</summary><p>
If you have been advised major surgery, a second opinion is reasonable and common. Bring every report, scan CD and biopsy result. Dr. Kanwal Jeet Singh will tell you plainly what he thinks, including when the plan you already have is a good one.
              </p>
            </details><details name="faq">
<summary>Will I need chemotherapy?</summary><p>
It depends on the type of cancer, where it is and how far it has spread, which the tests and the biopsy show. If chemotherapy or radiotherapy is advised, it is arranged with a cancer centre and timed around your surgery.
              </p>
            </details><details name="faq">
<summary>Is the Whipple operation done here?</summary><p>
{" The Whipple operation removes the head of the pancreas and nearby organs for some tumours. The doctor explains whether it is right for you and where it is best done."}
              </p>
            </details><details name="faq">
<summary>How long will I be in hospital?</summary><p>
It depends on the operation. After major cancer surgery, the stay is longer than after routine surgery, with the first days in the high-care room. You will be told what to expect before the operation.
              </p>
            </details><details name="faq">
<summary>Can my family join the discussions?</summary><p>
Yes, and we encourage it. Decisions about cancer surgery affect the whole family. Bring the people who will help you, and write down your questions before the visit.
              </p>
            </details><details name="faq">
<summary>I was operated on elsewhere and now have a leak. What can be done?</summary><p>
Come with every operation note, discharge paper and scan. Many leaks and fistulas settle with drains, nutrition and time. Some need an ERCP, a stent or a repair operation. The doctor explains which applies to you.
              </p>
            </details>{" "}<details name="faq">
<summary>What does the consultation cost?</summary><p>The consultation fee is shared at the time of booking. Call or WhatsApp and we will tell you before you confirm a time.</p>
            </details>{" "}<details name="faq">
<summary>How much does the surgery cost?</summary><p>The cost depends on the operation. A written estimate is given before admission, after the doctor examines you.</p>
            </details>
          </div>{" "}<h2 id="doctor" className="reveal">Your surgeon</h2>{" "}<div className="your-dr reveal" style={{ "--dc": "#0A7CC2" }}>
<div className="your-dr-img">
<img src="/images/doctors/dr-kanwal-jeet-singh.jpg" alt="Dr. Kanwal Jeet Singh" loading="lazy" width={1312} height={1199} />
            </div><div>
<span className="eyebrow">Gut unit</span><h3>Dr. Kanwal Jeet Singh</h3><p>{DOCTORS_FACTS[0].role}</p><ul>
<li><span>Experience</span>{experienceLines(DOCTORS_FACTS[0]).join(" · ")}</li><li><span>Training</span>{DOCTORS_FACTS[0].training}</li><li><span>At Healing Touch</span>{"Since " + SITE.founded.year}</li><li><span>Registration</span>Punjab Medical Council No. 27683</li>
              </ul><Link className="link" href="/doctors/dr-kanwal-jeet-singh/">Full profile</Link>
            </div>
          </div>{" "}<div className="reviewer">
<img src="/images/doctors/dr-kanwal-jeet-singh.jpg" alt="" loading="lazy" width={1312} height={1199} /><div><b>{DOCTORS_FACTS[0].reviewLine}</b><small>Published November 2026 · Last updated November 2026 · Last reviewed November 2026</small></div>
          </div>{" "}<h2 id="refs" className="reveal">References</h2>{" "}<ul className="refs reveal"><li>NICE guideline NG83, Oesophago-gastric cancer: assessment and management in adults (2018)</li></ul>{" "}<p className="muted reveal" style={{ "fontSize": "14px" }}>
{"Content is reviewed against our "}<Link href="/editorial-policy/">editorial and medical review policy</Link>.
          </p>
        </article>{" "}<aside className="aside-card reveal">
<span className="eyebrow">Gut unit</span>{" "}<h3>{"Talk to Dr. Kanwal Jeet "}<em>Singh</em>.</h3>{" "}<p>Bring every scan, biopsy and operation note. We will confirm a time on WhatsApp.</p>{" "}<a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">Book on WhatsApp</a>{" "}<a className="btn" href={"tel:"+SITE.phones[0].tel}>Call the hospital</a>{" "}<div className="status"><span className="dot" /><strong>Open now</strong><span>Open 24 hours</span></div>
        </aside>
      </div>
    </section>{" "}<RelatedGuides url="/services/gi-cancer-surgery/" />{" "}<section className="band sheet">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Related</span><h2>{"Also in the "}<em>gut unit</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="cards" data-cascade="100">
<Link className="card tilt" href="/services/endoscopy-colonoscopy-ercp/">
<Spot k="scope" cls="spot" /><h3>Endoscopy and ERCP</h3><p>Biopsy, stents and stone removal.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/gallbladder-stones/">
<Spot k="gall" cls="spot" /><h3>Gallbladder and bile duct</h3><p>Gallstones, jaundice and keyhole removal.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/hernia-repair/">
<Spot k="hernia" cls="spot" /><h3>Hernia repair</h3><p>Including repeat and scar hernias.</p><span className="more">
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
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: "GI cancer and repeat surgery" }];
