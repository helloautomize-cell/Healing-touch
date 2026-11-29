// Generated from resources/preview/doctors.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
/* eslint-disable @next/next/no-img-element */
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { bookUrl } from "@/lib/whatsapp";
import { SITE } from "@/lib/site-config";
import { DOCTORS_FACTS, experienceLines } from "@/lib/site-config";
import Link from "next/link";

export default function DoctorsBody(): JSX.Element {
  return (
    <>
<section className="p-hero solo">
<span className="blob" style={{ "width": "360px", "height": "360px", "background": "#F6C200", "right": "10%", "top": "-40px", "opacity": ".2" }} />{" "}<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Your doctors</span>{" "}<h1 style={{ "marginTop": "14px", "maxWidth": "14ch" }}>{"Two specialists. "}<em>One</em>{" roof."}</h1>{" "}<p className="lede">You see the same senior doctor at every visit, from the first conversation to the last check-up. No hand-offs, no new faces.</p>{" "}<div className="hero-ctas">
<a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">
{"Book a consultation "}<span className="end">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </a><a className="btn" href="#which">Which doctor should I see?</a>
          </div>
        </div>
      </div>
    </section>{" "}<section className="sec-tight" style={{ "paddingTop": "0" }}>
<div className="wrap">
<div className="dr3-list">
<article className="dr3" id="gut" style={{ "--dc": "#0A7CC2", "--soft": "#E3EEF7" }}>
<div className="dr3-media">
<span className="dr3-block" aria-hidden="true" />{" "}<div className="dr3-img para">
<img src="/images/doctors/dr-kanwal-jeet-singh.jpg" alt="Dr. Kanwal Jeet Singh" loading="lazy" width={1312} height={1199} />
              </div>{" "}<div className="dr3-card">
<small>Gut unit</small><b>Dr. Kanwal Jeet Singh</b><span><i />{"At Healing Touch " + "since " + SITE.founded.year}</span>
              </div>{" "}<span className="dr3-big" aria-hidden="true">01</span>
            </div>{" "}<div className="dr3-body">
<span className="dr3-eyebrow">01 · Gut unit</span>{" "}<h2 className="dr3-name">{"Dr. Kanwal Jeet "}<em>Singh</em>.</h2>{" "}<p className="dr3-role">{DOCTORS_FACTS[0].role}</p>{" "}<blockquote className="dr3-q">
<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18c0-6 2-10 7-12l1 2c-3 2-4 4-4 6h3v4H4zm9 0c0-6 2-10 7-12l1 2c-3 2-4 4-4 6h3v4h-7z" /></svg>He lives on the hospital premises, so he is close by when a patient needs him.
              </blockquote>{" "}<div className="dr3-cols">
<div className="dr3-focus">
<h3 className="dr3-sub">Sees patients for</h3><ol>
<li style={{ "--i": "0" }}>
<Link href="/services/gallbladder-stones/">
<span className="n">01</span><span className="t">Gallbladder and bile duct</span><span className="ar" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                        </span>
                      </Link>
                    </li><li style={{ "--i": "1" }}>
<Link href="/services/hernia-repair/">
<span className="n">02</span><span className="t">Hernia repair</span><span className="ar" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                        </span>
                      </Link>
                    </li><li style={{ "--i": "2" }}>
<Link href="/services/endoscopy-colonoscopy-ercp/">
<span className="n">03</span><span className="t">Endoscopy, colonoscopy and ERCP</span><span className="ar" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                        </span>
                      </Link>
                    </li><li style={{ "--i": "3" }}>
<Link href="/services/gi-cancer-surgery/">
<span className="n">04</span><span className="t">GI cancer and repeat surgery</span><span className="ar" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                        </span>
                      </Link>
                    </li>
                  </ol>
                </div>{" "}<div className="dr3-spec">
<h3 className="dr3-sub">At a glance</h3><dl>
<div><dt>Qualification</dt><dd>MS (General Surgery), gold medal, DMC Ludhiana, 1994</dd></div><div><dt>Experience</dt><dd>{experienceLines(DOCTORS_FACTS[0]).join(" · ")}</dd></div><div><dt>Registration</dt><dd>Punjab Medical Council No. 27683</dd></div><div><dt>Languages</dt><dd>Punjabi, Hindi, English</dd></div>
                  </dl>
                </div>
              </div>{" "}<div className="dr3-path" aria-label="Career path">
<span className="dr3-line"><i /></span><ol>
<li style={{ "--k": "0" }}><b>1994</b><span>Ludhiana · Gold medal</span></li><li style={{ "--k": "1" }}><b>1995</b><span>Chandigarh · GMCH</span></li><li style={{ "--k": "2" }}><b>1997</b><span>Lucknow · SGPGIMS fellowship</span></li><li style={{ "--k": "3" }}><b>2000s</b><span>Jalandhar · Head, GI surgery</span></li><li style={{ "--k": "4" }}><b>{SITE.founded.year}</b><span>Healing Touch</span></li>
                </ol>
              </div>{" "}<div className="dr3-cta">
<Link className="btn primary" href="/doctors/dr-kanwal-jeet-singh/">
{"Full profile "}<span className="end">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </span>
                </Link><a className="btn wa" target="_blank" rel="noopener" href={bookUrl()}>Ask Dr. Kanwal on WhatsApp</a>
              </div>
            </div>
          </article>{" "}<article className="dr3 flip" id="women" style={{ "--dc": "#8E2077", "--soft": "#F3E4EF" }}>
<div className="dr3-media">
<span className="dr3-block" aria-hidden="true" />{" "}<div className="dr3-img para">
<img src="/images/doctors/dr-nivedita-singh.jpg" alt="Dr. Nivedita Singh" loading="lazy" width={1122} height={1402} />
              </div>{" "}<div className="dr3-card">
<small>Women's unit</small><b>Dr. Nivedita Singh</b><span><i />{"At Healing Touch " + "since " + SITE.founded.year}</span>
              </div>{" "}<span className="dr3-big" aria-hidden="true">02</span>
            </div>{" "}<div className="dr3-body">
<span className="dr3-eyebrow">02 · Women's unit</span>{" "}<h2 className="dr3-name">{"Dr. Nivedita "}<em>Singh</em>.</h2>{" "}<p className="dr3-role">{DOCTORS_FACTS[1].role.replace(/\.$/, ", and director of Healing Touch Hospital.")}</p>{" "}<blockquote className="dr3-q">
<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18c0-6 2-10 7-12l1 2c-3 2-4 4-4 6h3v4H4zm9 0c0-6 2-10 7-12l1 2c-3 2-4 4-4 6h3v4h-7z" /></svg>She is in the hospital round the clock for women in labour.
              </blockquote>{" "}<div className="dr3-cols">
<div className="dr3-focus">
<h3 className="dr3-sub">Sees patients for</h3><ol>
<li style={{ "--i": "0" }}>
<Link href="/services/pregnancy-care/">
<span className="n">01</span><span className="t">Pregnancy and delivery</span><span className="ar" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                        </span>
                      </Link>
                    </li><li style={{ "--i": "1" }}>
<Link href="/services/pregnancy-care/#painless">
<span className="n">02</span><span className="t">Painless delivery</span><span className="ar" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                        </span>
                      </Link>
                    </li><li style={{ "--i": "2" }}>
<Link href="/services/fibroids-cysts-gynae-surgery/">
<span className="n">03</span><span className="t">Fibroids, cysts and gynae surgery</span><span className="ar" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                        </span>
                      </Link>
                    </li><li style={{ "--i": "3" }}>
<Link href="/services/help-to-conceive/">
<span className="n">04</span><span className="t">Help to conceive</span><span className="ar" aria-hidden="true">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                        </span>
                      </Link>
                    </li>
                  </ol>
                </div>{" "}<div className="dr3-spec">
<h3 className="dr3-sub">At a glance</h3><dl>
<div><dt>Qualification</dt><dd>MBBS, GMC Chandigarh, 1996 · MD (Obstetrics and Gynaecology), PGIMS Rohtak, 2001</dd></div><div><dt>Experience</dt><dd>{experienceLines(DOCTORS_FACTS[1]).join(" · ")}</dd></div><div><dt>Registration</dt><dd>Punjab Medical Council No. 29621</dd></div><div><dt>Languages</dt><dd>Punjabi, Hindi, English</dd></div>
                  </dl>
                </div>
              </div>{" "}<div className="dr3-path" aria-label="Career path">
<span className="dr3-line"><i /></span><ol>
<li style={{ "--k": "0" }}><b>1996</b><span>Chandigarh · MBBS</span></li><li style={{ "--k": "1" }}><b>2001</b><span>Rohtak · MD</span></li><li style={{ "--k": "2" }}><b>{"Before " + SITE.founded.year}</b><span>Consultant and head of unit</span></li><li style={{ "--k": "3" }}><b>{SITE.founded.year}</b><span>Healing Touch</span></li><li style={{ "--k": "4" }}><b>Today</b><span>Pregnancy, gynae surgery, fertility</span></li>
                </ol>
              </div>{" "}<div className="dr3-cta">
<Link className="btn primary" href="/doctors/dr-nivedita-singh/">
{"Full profile "}<span className="end">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </span>
                </Link><a className="btn wa" target="_blank" rel="noopener" href={bookUrl()}>Ask Dr. Nivedita on WhatsApp</a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>{" "}<section className="band sheet">
<div className="wrap">
<p className="why-big scrub" style={{ "maxWidth": "26ch" }}>
{"\"We start every day hoping we can help each patient who walks in. The treatment is ours to plan carefully. The decision is always "}<em>yours</em>{".\""}
        </p>{" "}<p className="muted" style={{ "marginTop": "18px", "fontFamily": "var(--label)", "fontSize": "12px", "letterSpacing": ".12em", "textTransform": "uppercase" }}>
Dr. Kanwal Jeet Singh and Dr. Nivedita Singh
        </p>
      </div>
    </section>{" "}<section className="sec-tight">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Seeing your doctor</span><h2>{"What every visit "}<em>includes</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span><p className="lede">The same way of working in both units.</p>
        </div>{" "}<div className="mini-facts four" data-cascade="100">
<div>
<small>Every visit</small><b>One senior doctor</b><p>The doctor you meet at the first visit is the doctor who treats you, operates if needed and sees you at follow-up.</p>
          </div><div>
<small>Before tests</small><b>Your reports, read first</b><p>Bring every old report. The doctor reads them before ordering anything, so tests are not repeated.</p>
          </div><div>
<small>Before you decide</small><b>Options, written down</b><p>Each option, including waiting, is explained and written down, so you can talk it over at home.</p>
          </div><div>
<small>After you leave</small><b>A number you can reach</b><p>A next date, and a phone and WhatsApp number for questions after you go home.</p>
          </div>
        </div>
      </div>
    </section>{" "}<section id="which" className="band sheet">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Where to start</span><h2>{"Which doctor should "}<em>I see</em>?</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span><p className="lede">Match what you feel to the right unit. If you are still not sure, message us and we will tell you.</p>
        </div>{" "}<div className="sym-map" data-cascade="90">
<div className="sym-col" style={{ "--dc": "#0A7CC2" }}>
<div className="sym-h"><span>Gut unit</span><b>Dr. Kanwal Jeet Singh</b></div>{" "}<Link href="/services/gallbladder-stones/"><span>Pain after meals in the upper right belly</span><i>Gallbladder</i></Link>{" "}<a href="#gut"><span>Burning, acidity or trouble swallowing</span><i>Endoscopy</i></a>{" "}<a href="#gut"><span>A bulge in the groin or near the navel</span><i>Hernia</i></a>{" "}<a href="#gut"><span>Bleeding or pain when passing stool</span><i>Piles and fissure</i></a>{" "}<a href="#gut"><span>Yellow eyes, weight loss or a change in bowel habit</span><i>Further tests</i></a>
          </div>{" "}<div className="sym-col" style={{ "--dc": "#8E2077" }}>
<div className="sym-h"><span>Women's unit</span><b>Dr. Nivedita Singh</b></div>{" "}<Link href="/services/pregnancy-care/"><span>A positive pregnancy test</span><i>Pregnancy care</i></Link>{" "}<a href="#women"><span>Heavy, painful or irregular periods</span><i>Gynaecology</i></a>{" "}<a href="#women"><span>A lump or swelling found on a scan</span><i>Fibroids and cysts</i></a>{" "}<a href="#women"><span>Trying for a baby for a year or more</span><i>Help to conceive</i></a>{" "}<a href="#women"><span>A heavy feeling or something coming down</span><i>Prolapse</i></a>
          </div>
        </div>
      </div>
    </section>{" "}<section className="">
<div className="wrap">
<div className="split" style={{ "alignItems": "start" }}>
<div className="sec-head reveal rule-draw" style={{ "margin": "0" }}>
<span className="eyebrow">OPD</span><h2>{"When the doctors "}<em>see patients</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
          </div>{" "}<div className="opd-grid" data-cascade="110">
<div className="opd" style={{ "--dc": "#0A7CC2" }}>
<small>Gut unit</small><h3>Dr. Kanwal Jeet Singh</h3><div className="opd-week" aria-hidden="true">
<span data-day="Monday">Mon</span><span data-day="Tuesday">Tue</span><span data-day="Wednesday">Wed</span><span data-day="Thursday">Thu</span><span data-day="Friday">Fri</span><span data-day="Saturday">Sat</span><span data-day="Sunday">Sun</span>
              </div><ul><li data-days="0-6"><span>Every day</span><b>Open 24 hours</b></li></ul>
            </div><div className="opd" style={{ "--dc": "#8E2077" }}>
<small>Women's unit</small><h3>Dr. Nivedita Singh</h3><div className="opd-week" aria-hidden="true">
<span data-day="Monday">Mon</span><span data-day="Tuesday">Tue</span><span data-day="Wednesday">Wed</span><span data-day="Thursday">Thu</span><span data-day="Friday">Fri</span><span data-day="Saturday">Sat</span><span data-day="Sunday">Sun</span>
              </div><ul><li data-days="0-6"><span>Every day</span><b>Open 24 hours</b></li></ul>
            </div>
          </div>
        </div>{" "}<figure className="photo-c wipe">
<img src="/images/doctors/doctors-corridor.jpg" alt="Dr. Kanwal Jeet Singh and Dr. Nivedita Singh standing together in a hospital corridor" loading="lazy" style={{ "objectPosition": "50% 40%" }} width={1536} height={1024} /><figcaption>Both doctors, at Healing Touch.</figcaption>
        </figure>
      </div>
    </section>{" "}<section className="band sheet">
<div className="wrap split" style={{ "alignItems": "start" }}>
<div className="sec-head reveal rule-draw" style={{ "margin": "0" }}>
<span className="eyebrow">Questions</span><h2>{"About your "}<em>doctors</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="faq-list" data-cascade="80">
<details name="faq" open>
<summary>Can I choose which doctor I see?</summary><p>
{"Yes. Pick the doctor when you book. For stomach, liver, gallbladder, bowel, hernia or "}<Link href="/services/piles-fissure-fistula/">piles</Link>, it is Dr. Kanwal Jeet Singh. For pregnancy, periods, fibroids, cysts or fertility, it is Dr. Nivedita Singh.
            </p>
          </details><details name="faq">
<summary>Will I see a junior doctor instead?</summary><p>No. Healing Touch is run by two senior doctors, and you see the doctor you booked at every visit.</p>
          </details><details name="faq">
<summary>Can I get a second opinion here?</summary><p>
Yes. Bring all your reports, scans and the notes from the doctor you saw. The doctor will go through them with you and say plainly what they think, including when the plan you have is a good one.
            </p>
          </details><details name="faq"><summary>Which languages do the doctors speak?</summary><p>Punjabi, Hindi and English.</p></details><details name="faq">
<summary>Can I message the doctor after my visit?</summary><p>
Yes. Use the hospital WhatsApp or phone number for questions after your visit. For anything urgent, call or come in, and in an emergency call 108 or 112.
            </p>
          </details>
        </div>
      </div>
    </section>{" "}<section>
<div className="wrap cta reveal">
<h2>{"Book with the right "}<em>doctor</em>.</h2>{" "}<p className="lede">Send us your main problem on WhatsApp. We will confirm a time with the right doctor.</p>{" "}<div className="hero-ctas">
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
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Doctors" }];
