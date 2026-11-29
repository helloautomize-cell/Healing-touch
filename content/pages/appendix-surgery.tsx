// Generated from resources/preview/appendix-surgery.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
/* eslint-disable @next/next/no-img-element */
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { bookUrl } from "@/lib/whatsapp";
import { SITE } from "@/lib/site-config";
import Image from "next/image";
import { Spot } from "@/components/illustrations";
import { CardIll } from "@/components/illustrations";
import { DOCTORS_FACTS, experienceLines } from "@/lib/site-config";
import Link from "next/link";
import RelatedGuides from "@/components/site/RelatedGuides";

export default function AppendixSurgeryBody(): JSX.Element {
  return (
    <>
<section className="p-hero">
<span className="blob" style={{ "width": "340px", "height": "340px", "background": "#E9A0A6", "right": "4%", "top": "20px", "opacity": ".22" }} />{" "}<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Gut unit · Emergency surgery</span>{" "}<h1 style={{ "marginTop": "14px" }}>{"Appendix pain and "}<em>surgery</em>.</h1>{" "}<p className="lede">
Appendicitis causes sudden pain in the lower right belly and needs a doctor the same day. Dr. Kanwal Jeet Singh diagnoses and treats appendicitis at Healing Touch, usually by keyhole surgery, in adults and children.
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
<Image src="/images/services/appendix-sofa.jpg" alt="A young man lying on a sofa holding his lower right belly while his mother sits beside him with a phone" fill sizes="(min-width: 900px) 520px, 100vw" priority style={{ objectPosition: "50% 40%" }} /><div className="hero-chip"><Spot k="appendix" cls="spot" /><span><small>Inside</small>Same-day care for sudden pain</span></div>
        </div>
      </div>
    </section>{" "}<section className="sec-tight" style={{ "paddingTop": "0" }}>
<div className="wrap doc-grid">
<nav className="toc" aria-label="On this page">
<b>On this page</b><a href="#what">What is appendicitis?</a><a href="#who">Who should be checked</a><a href="#tests">How it is diagnosed</a><a href="#options">Your options</a><a href="#prepare">Before and after</a><a href="#recovery">Recovery</a><a href="#urgent">When it is urgent</a><a href="#faq">Questions</a><a href="#doctor">Your surgeon</a>
        </nav>{" "}<article className="prose">
<p className="answer">
<b>Quick answer:</b>{" Sudden pain that starts around the navel and moves to the lower right belly can be appendicitis. It needs a doctor the same day. The usual treatment is surgery to remove the appendix, often by keyhole surgery. Left untreated, the appendix can burst and spread infection through the belly."}
          </p>{" "}<h2 id="what" className="reveal">Appendicitis, explained</h2>{" "}<p>
The appendix is a small, finger-shaped pouch joined to the large bowel, low on the right side of the belly. When it gets blocked and infected, it swells and becomes painful. If it is not treated, it can burst and spread infection through the belly.
          </p>{" "}<figure className="ill-fig reveal">
<CardIll k="appendix" /><figcaption>The large bowel and the appendix, low on the right side. Simplified drawing.</figcaption>
          </figure>{" "}<div className="mini-facts" data-cascade="100">
<div><small>First</small><b>Pain near the navel</b><p>A dull pain around the belly button, often with loss of appetite.</p></div><div>
<small>Then</small><b>Pain moves to the right</b><p>Within hours the pain moves low on the right side and becomes sharp. It is worse when you walk or cough.</p>
            </div><div><small>Often</small><b>Other signs</b><p>Nausea or vomiting, a mild fever, and not wanting to eat.</p></div>
          </div>{" "}<h2 id="who" className="reveal">Who should be checked the same day</h2>{" "}<ul data-cascade="70">
<li>Pain in the lower right belly that is getting worse over hours.</li><li>Pain that is worse when you walk, cough or go over a bump in the car.</li><li>Belly pain with fever and vomiting.</li><li>A child who will not eat, lies still and holds the right side of the belly.</li><li>Pregnant women with new pain on the right side, as the appendix can sit higher in pregnancy.</li>
          </ul>{" "}<p>Do not take strong painkillers or a laxative before you are seen, because they can hide the signs or make things worse.</p>{" "}<h2 id="tests" className="reveal">How it is diagnosed</h2>{" "}<ol className="timeline-v" data-cascade="140">
<li><b>Examination</b>Dr. Kanwal Jeet Singh asks about the pain and gently presses on your belly.</li><li><b>Blood and urine tests</b>To look for signs of infection, and to rule out a urine infection or kidney stone.</li><li><b>Scan</b>An ultrasound, and sometimes a CT scan, to see the appendix and check for other causes.</li><li><b>Decision</b>Whether you need surgery now, and which kind.</li>
          </ol>{" "}<h2 id="options" className="reveal">Your options</h2>{" "}<div className="opts-list" data-cascade="110">
<div className="opt-row">
<div className="opt-h"><small>Most people</small><b>Keyhole removal</b></div><dl>
<div><dt>Who it suits</dt><dd>Most adults and children with appendicitis.</dd></div><div><dt>What it involves</dt><dd>The appendix is removed through three small cuts, under general anaesthesia.</dd></div><div><dt>Recovery</dt><dd>Usually home in a day or two, with small scars.</dd></div>
              </dl>
            </div><div className="opt-row">
<div className="opt-h"><small>Some people</small><b>Open removal</b></div><dl>
<div><dt>Who it suits</dt><dd>A burst appendix with a lot of infection, or when keyhole surgery is not suitable.</dd></div><div><dt>What it involves</dt><dd>The appendix is removed through one cut low on the right side.</dd></div><div><dt>Recovery</dt><dd>A slightly longer stay, and a few weeks before heavy work.</dd></div>
              </dl>
            </div><div className="opt-row">
<div className="opt-h"><small>A few people</small><b>Antibiotics first</b></div><dl>
<div><dt>Who it suits</dt><dd>Some mild cases, or a walled-off abscess.</dd></div><div><dt>What it involves</dt><dd>Antibiotics through a drip, with close watching. Surgery may still be needed later.</dd></div><div><dt>Recovery</dt><dd>The doctor explains the chance of the pain coming back.</dd></div>
              </dl>
            </div>
          </div>{" "}<figure className="photo-c wipe">
<img src="/images/services/hospital-bed.jpg" alt="A clean, made hospital bed beside a sunny window, with water and a folded blanket" loading="lazy" style={{ "objectPosition": "50% 50%" }} width={1672} height={941} /><figcaption>Most people go home within a day or two.</figcaption>
          </figure>{" "}<h2 id="prepare" className="reveal">Before and after surgery</h2>{" "}<div className="chk-grid" data-cascade="110">
<div className="chk">
<b>Before surgery</b><ul>
<li>Do not eat or drink once you suspect appendicitis</li><li>Bring a list of your medicines and allergies</li><li>Bring any scans done elsewhere</li><li>A family member to stay with you</li>
              </ul>
            </div><div className="chk">
<b>At home after</b><ul>
<li>Walk a little more each day</li><li>Keep the wounds clean and dry</li><li>Eat light meals at first, then normal food</li><li>No heavy lifting until the doctor says so</li>
              </ul>
            </div>
          </div>{" "}<h2 id="recovery" className="reveal">Recovery, step by step</h2>{" "}<ol className="recover" data-cascade="120">
<li><small>The day of surgery</small><b>Up and walking</b><p>You walk the same day or the next. Pain is eased with medicines.</p></li><li><small>Going home</small><b>Usually a day or two</b><p>Longer if the appendix had burst, as you may need antibiotics through a drip.</p></li><li><small>Your check-up</small><b>Wound and report</b><p>The wounds are checked, and the report of the appendix is explained.</p></li><li>
<small>Back to routine</small><b>School and work</b><p>Light work and school within one to two weeks after keyhole surgery for most people.</p>
            </li>
          </ol>{" "}<div className="urgent" id="urgent">
<h3>
<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
<path d="M12 3l10 18H2z" /><path d="M12 10v5M12 18v.5" />
              </svg>When to come to the hospital at once
            </h3>{" "}<ul>
<li>Severe belly pain that is getting worse</li><li>Pain with high fever, shivering or repeated vomiting</li><li>A hard, swollen belly</li><li>After surgery: fever, wound redness, pus, or pain that is getting worse</li>
            </ul>{" "}<p style={{ "margin": "0" }}>{"In an emergency, call "}<b>108</b>{" or "}<b>112</b>, or come to the hospital.</p>
          </div>{" "}<h2 id="faq" className="reveal">Questions</h2>{" "}<div className="faq-list">
<details name="faq" open>
<summary>Can I live normally without my appendix?</summary><p>Yes. The appendix has no important job in adults, and removing it does not change how you digest food or live your life.</p>
            </details><details name="faq">
<summary>Can appendicitis be treated with medicines alone?</summary><p>
Some mild cases settle with antibiotics, but the pain can come back. For most people, removing the appendix is the safer and more lasting treatment. The doctor explains which suits you.
              </p>
            </details><details name="faq">
<summary>What if the appendix has already burst?</summary><p>
Surgery is still done, the belly is washed out, and antibiotics are given through a drip for a few days. Recovery takes a little longer, and the doctor watches closely for any collection of pus.
              </p>
            </details><details name="faq">
<summary>Is it safe to operate in pregnancy?</summary><p>
Yes. Appendicitis in pregnancy is treated, because a burst appendix is a bigger risk to mother and baby than the operation. The surgery is planned together with the women's unit.
              </p>
            </details><details name="faq">
<summary>Can children have keyhole surgery?</summary><p>Yes. Most children with appendicitis can have keyhole surgery. A parent can stay with the child before and after the operation.</p>
            </details><details name="faq">
<summary>How soon can I eat after surgery?</summary><p>Usually sips of water a few hours after surgery, then light food the next day. If the appendix had burst, eating may start more slowly.</p>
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
          </div>{" "}<h2 id="refs" className="reveal">References</h2>{" "}<ul className="refs reveal"><li>WSES Jerusalem guidelines for diagnosis and treatment of acute appendicitis (2020)</li></ul>{" "}<p className="muted reveal" style={{ "fontSize": "14px" }}>
{"Content is reviewed against our "}<Link href="/editorial-policy/">editorial and medical review policy</Link>.
          </p>
        </article>{" "}<aside className="aside-card reveal">
<span className="eyebrow">Gut unit</span>{" "}<h3>{"Talk to Dr. Kanwal Jeet "}<em>Singh</em>.</h3>{" "}<p>For sudden severe pain, call or come in. Do not wait for a booking. We will confirm a time on WhatsApp.</p>{" "}<a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">Book on WhatsApp</a>{" "}<a className="btn" href={"tel:"+SITE.phones[0].tel}>Call the hospital</a>{" "}<div className="status"><span className="dot" /><strong>Open now</strong><span>Open 24 hours</span></div>
        </aside>
      </div>
    </section>{" "}<RelatedGuides url="/services/appendix-surgery/" />{" "}<section className="band sheet">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Related</span><h2>{"Also in the "}<em>gut unit</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="cards" data-cascade="100">
<Link className="card tilt" href="/services/hernia-repair/">
<Spot k="hernia" cls="spot" /><h3>Hernia repair</h3><p>Groin, navel and scar hernias.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/gallbladder-stones/">
<Spot k="gall" cls="spot" /><h3>Gallbladder stones</h3><p>Pain after meals and keyhole removal.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/endoscopy-colonoscopy-ercp/">
<Spot k="scope" cls="spot" /><h3>Endoscopy and ERCP</h3><p>A thin camera to look inside and treat.</p><span className="more">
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
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: "Appendix" }];
