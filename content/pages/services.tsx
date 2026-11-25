// Generated from resources/preview/services.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
/* eslint-disable @next/next/no-img-element */
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import Link from "next/link";
import { bookUrl } from "@/lib/whatsapp";
import { SITE } from "@/lib/site-config";
import { Scene } from "@/components/illustrations";
import { Spot } from "@/components/illustrations";

export default function ServicesBody(): JSX.Element {
  return (
    <>
<section className="p-hero">
<span className="blob" style={{ "width": "340px", "height": "340px", "background": "#F2A25C", "left": "-80px", "top": "40px" }} />{" "}<span className="blob" style={{ "width": "300px", "height": "300px", "background": "#0A7CC2", "right": "-60px", "bottom": "-40px", "opacity": ".18" }} />{" "}<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Two units, one roof</span>{" "}<h1 style={{ "marginTop": "14px" }}>{"What we "}<em>treat</em>.</h1>{" "}<p className="lede">
{"Healing Touch has two units. The gut unit, led by Dr. Kanwal Jeet Singh, treats problems of the "}<Link href="/services/gi-cancer-surgery/">food pipe</Link>, stomach, liver, gallbladder, pancreas and bowel, and the belly wall. The women's unit, led by Dr. Nivedita Singh, cares for pregnancy, birth, gynaecology and fertility.
          </p>{" "}<div className="hero-ctas">
<a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">
{"Book a consultation "}<span className="end">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </a><a className="btn" href={"tel:"+SITE.phones[0].tel}>
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>Call the hospital
            </a>
          </div>
        </div>{" "}<div className="ill"><Scene name="both" /></div>
      </div>
    </section>{" "}<div className="wrap">
<div className="facts" data-cascade="120">
<div><small>Open since</small><b>{"May " + SITE.founded.year}</b><span>Urban Estate, Jalandhar</span></div>{" "}<div><small>Units</small><b><span data-count="2">2</span></b><span>Gut surgery and women's health</span></div>{" "}<div><small>In-house</small><b>Endoscopy</b><span>Upper GI, colonoscopy, ERCP</span></div>{" "}<div><small>Birth</small><b>Labour room</b><span>Next to the operation theatre</span></div>
      </div>
    </div>{" "}<section className="sec-tight">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Where to start</span><h2>{"Match what you feel to the "}<em>right doctor</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span><p className="lede">Not a diagnosis. Just a guide to which unit to book, so your first visit is with the right person.</p>
        </div>{" "}<div className="sym-map" data-cascade="90">
<div className="sym-col" style={{ "--dc": "#0A7CC2" }}>
<div className="sym-h"><span>Gut unit</span><b>Dr. Kanwal Jeet Singh</b></div>{" "}<Link href="/services/gallbladder-stones/"><span>Pain after meals in the upper right belly</span><i>Gallbladder</i></Link>{" "}<a href="#gut"><span>Burning, acidity or trouble swallowing</span><i>Endoscopy</i></a>{" "}<a href="#gut"><span>A bulge in the groin or near the navel</span><i>Hernia</i></a>{" "}<a href="#gut"><span>Bleeding or pain when passing stool</span><i>Piles and fissure</i></a>{" "}<a href="#gut"><span>Yellow eyes, weight loss or a change in bowel habit</span><i>Further tests</i></a>
          </div>{" "}<div className="sym-col" style={{ "--dc": "#8E2077" }}>
<div className="sym-h"><span>Women's unit</span><b>Dr. Nivedita Singh</b></div>{" "}<Link href="/services/pregnancy-care/"><span>A positive pregnancy test</span><i>Pregnancy care</i></Link>{" "}<a href="#women"><span>Heavy, painful or irregular periods</span><i>Gynaecology</i></a>{" "}<a href="#women"><span>A lump or swelling found on a scan</span><i>Fibroids and cysts</i></a>{" "}<a href="#women"><span>Trying for a baby for a year or more</span><i>Help to conceive</i></a>{" "}<a href="#women"><span>A heavy feeling or something coming down</span><i>Prolapse</i></a>
          </div>
        </div>
      </div>
    </section>{" "}<section id="gut" className="sec-tight">
<div className="wrap">
<div className="unit-head reveal rule-draw">
<div>
<span className="eyebrow">Gut unit · Dr. Kanwal Jeet Singh</span><h2 style={{ "marginTop": "12px" }}>{"The digestive system, "}<em>end to end</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span><p>From the food pipe to the bowel, including emergencies and problems after surgery done elsewhere.</p>
          </div>{" "}<Link className="btn" href="/doctors/dr-kanwal-jeet-singh/">Meet Dr. Kanwal Jeet Singh</Link>
        </div>{" "}<div className="cards" data-cascade="90">
<Link className="card tilt" href="/services/gallbladder-stones/">
<Spot k="gall" cls="spot" /><h3>Gallbladder and bile duct</h3><p>Gallstones, stones in the bile duct and jaundice. Keyhole gallbladder removal and ERCP.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>{" "}<Link className="card tilt" href="/services/hernia-repair/">
<Spot k="hernia" cls="spot" /><h3>Hernia repair</h3><p>Groin, navel and scar hernias, including large and repeat hernias. Mesh repair, open or keyhole.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>{" "}<Link className="card tilt" href="/services/piles-fissure-fistula/">
<Spot k="piles" cls="spot" /><h3>Piles, fissure and fistula</h3><p>Bleeding, pain or swelling near the anus. Diet and medicines first, then banding, stapler or surgery if needed.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>{" "}<Link className="card tilt" href="/services/appendix-surgery/">
<Spot k="appendix" cls="spot" /><h3>Appendix</h3><p>Sudden pain in the lower right belly. Keyhole or open removal of the appendix.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>{" "}<Link className="card tilt" href="/services/endoscopy-colonoscopy-ercp/">
<Spot k="scope" cls="spot" /><h3>Endoscopy, colonoscopy and ERCP</h3><p>A thin camera to look inside, take samples, remove polyps, stop bleeding or clear a blocked bile duct.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>{" "}<Link className="card tilt" href="/services/gi-cancer-surgery/">
<Spot k="complex" cls="spot" /><h3>GI cancer and repeat surgery</h3><p>Surgery for cancers of the food pipe, stomach, liver, pancreas and bowel, and care after surgery elsewhere.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>{" "}<Link className="card tilt" href="/services/thyroid-breast-surgery/">
<Spot k="thyroid" cls="spot" /><h3>Thyroid and breast</h3><p>Thyroid swellings and breast lumps that need surgery.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>
        </div>
      </div>
    </section>{" "}<section id="women" className="band sheet">
<div className="wrap">
<div className="unit-head reveal rule-draw">
<div>
<span className="eyebrow">Women's unit · Dr. Nivedita Singh</span><h2 style={{ "marginTop": "12px" }}>{"Pregnancy, birth and "}<em>women's health</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span><p>From the first scan to the weeks after birth, and gynaecology at every age.</p>
          </div>{" "}<Link className="btn" href="/doctors/dr-nivedita-singh/">Meet Dr. Nivedita Singh</Link>
        </div>{" "}<div className="cards" data-cascade="90">
<Link className="card tilt" href="/services/pregnancy-care/">
<Spot k="preg" cls="spot" /><h3>Pregnancy and delivery</h3><p>Regular check-ups, normal delivery, caesarean section and care after birth.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>{" "}<Link className="card tilt" href="/services/pregnancy-care/#painless">
<Spot k="heart" cls="spot" /><h3>Painless delivery</h3><p>An epidural for labour pain, given by an anaesthetist, if it is safe for you.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>{" "}<Link className="card tilt" href="/services/high-risk-pregnancy/">
<Spot k="baby" cls="spot" /><h3>High-risk pregnancy</h3><p>Closer care for high blood pressure, diabetes, twins or problems in an earlier pregnancy.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>{" "}<Link className="card tilt" href="/services/fibroids-cysts-gynae-surgery/">
<Spot k="gyn" cls="spot" /><h3>Fibroids, cysts and gynae surgery</h3><p>Heavy or painful periods, fibroids, ovarian cysts and prolapse. Keyhole and open surgery.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>{" "}<Link className="card tilt" href="/services/help-to-conceive/">
<Spot k="fert" cls="spot" /><h3>Help to conceive</h3><p>Tests for both partners, tests of the tubes and womb, and treatment explained step by step.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>
        </div>
      </div>
    </section>{" "}<section className="sec-tight">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Under one roof</span><h2>{"Where your care "}<em>happens</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span><p className="lede">Real photos of the hospital. The rooms you will see on the day.</p>
        </div>{" "}<div className="photo-row" data-cascade="100">
<figure>
<img src="/images/clinic/theatre.jpg" alt="The operation theatre" loading="lazy" width={1400} height={933} /><figcaption><b>Operation theatre</b>Keyhole and open surgery for both units.</figcaption>
          </figure>{" "}<figure>
<img src="/images/clinic/endoscopy-tower.jpg" alt="Endoscopy equipment" loading="lazy" style={{ "objectPosition": "50% 30%" }} width={733} height={1100} /><figcaption><b>Endoscopy</b>Upper GI endoscopy, colonoscopy and ERCP in-house.</figcaption>
          </figure>{" "}<figure>
<img src="/images/clinic/newborn-warmer-2.jpg" alt="A newborn warmer in the labour room" loading="lazy" style={{ "objectPosition": "50% 40%" }} width={933} height={1400} /><figcaption><b>Labour room</b>Next to the theatre, with a newborn warmer ready.</figcaption>
          </figure>{" "}<figure>
<img src="/images/clinic/high-care-room.jpg" alt="The high-care room" loading="lazy" width={1400} height={933} /><figcaption><b>High-care room</b>Closer watch after major surgery or a difficult birth.</figcaption>
          </figure>
        </div>
      </div>
    </section>{" "}<section>
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">What your care includes</span><h2>{"The same four steps, "}<em>every time</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="stack">
<article className="stack-card card" style={{ "--n": "0", "padding": "clamp(26px,4vw,48px)" }}>
<div className="split">
<div>
<span className="eyebrow">Step 01</span><h3 style={{ "fontSize": "clamp(28px,3vw,40px)", "marginTop": "10px" }}>We listen and examine.</h3><p style={{ "fontSize": "17.5px", "marginTop": "12px" }}>
You tell us what is wrong in your own words. The doctor examines you and reads every report you bring.
                </p>
              </div><div style={{ "justifySelf": "center", "width": "180px" }}><Spot k="heart" cls="spot" /></div>
            </div>
          </article>{" "}<article className="stack-card card" style={{ "--n": "1", "padding": "clamp(26px,4vw,48px)" }}>
<div className="split">
<div>
<span className="eyebrow">Step 02</span><h3 style={{ "fontSize": "clamp(28px,3vw,40px)", "marginTop": "10px" }}>Only the tests that matter.</h3><p style={{ "fontSize": "17.5px", "marginTop": "12px" }}>
Dr. Kanwal Jeet Singh or Dr. Nivedita Singh decides the right tests after examining you, so nothing is repeated or wasted.
                </p>
              </div><div style={{ "justifySelf": "center", "width": "180px" }}><Spot k="scope" cls="spot" /></div>
            </div>
          </article>{" "}<article className="stack-card card" style={{ "--n": "2", "padding": "clamp(26px,4vw,48px)" }}>
<div className="split">
<div>
<span className="eyebrow">Step 03</span><h3 style={{ "fontSize": "clamp(28px,3vw,40px)", "marginTop": "10px" }}>Options, explained.</h3><p style={{ "fontSize": "17.5px", "marginTop": "12px" }}>
Every option, including waiting and watching, with what it involves, the recovery and the visits. You choose.
                </p>
              </div><div style={{ "justifySelf": "center", "width": "180px" }}><Spot k="complex" cls="spot" /></div>
            </div>
          </article>{" "}<article className="stack-card card" style={{ "--n": "3", "padding": "clamp(26px,4vw,48px)" }}>
<div className="split">
<div>
<span className="eyebrow">Step 04</span><h3 style={{ "fontSize": "clamp(28px,3vw,40px)", "marginTop": "10px" }}>Follow-up you can reach.</h3><p style={{ "fontSize": "17.5px", "marginTop": "12px" }}>
A clear next date, and a number to call or WhatsApp if something worries you after you go home.
                </p>
              </div><div style={{ "justifySelf": "center", "width": "180px" }}><Spot k="baby" cls="spot" /></div>
            </div>
          </article>
        </div>
      </div>
    </section>{" "}<section className="band sheet">
<div className="wrap split" style={{ "alignItems": "start" }}>
<div className="sec-head reveal rule-draw" style={{ "margin": "0" }}>
<span className="eyebrow">Questions about services</span><h2>{"Before you "}<em>book</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span><p className="muted">Short answers. The doctor will go through the details with you.</p>
        </div>{" "}<div className="faq-list" data-cascade="80">
<details name="faq" open>
<summary>Which doctor should I see?</summary><p>
{"For stomach, liver, gallbladder, bowel, hernia or "}<Link href="/services/piles-fissure-fistula/">piles</Link>, see Dr. Kanwal Jeet Singh in the gut unit. For pregnancy, periods, fibroids, cysts or fertility, see Dr. Nivedita Singh in the women's unit. If you are not sure, message us and we will tell you.
            </p>
          </details>{" "}<details name="faq">
<summary>Do I need a referral letter?</summary><p>No. You can book directly. If another doctor has seen you, bring their notes and reports, because they help us plan without repeating tests.</p>
          </details>{" "}<details name="faq">
<summary>Is endoscopy done at the hospital?</summary><p>
{"Yes. Upper GI "}<Link href="/services/endoscopy-colonoscopy-ercp/">endoscopy</Link>, colonoscopy and ERCP are done in-house. You will be told how to prepare when you book, including how long to fast.
            </p>
          </details>{" "}<details name="faq">
<summary>Do you accept health insurance?</summary><p>{" Please bring your insurance card and a photo ID, and ask at reception about cashless treatment for your policy."}</p>
          </details>{" "}<details name="faq">
<summary>Are emergencies seen?</summary><p>
{" Emergencies such as severe belly pain, bleeding in pregnancy or labour are seen at the hospital. In a medical emergency, call 108 or 112, or come straight in."}
            </p>
          </details>{" "}<details name="faq">
<summary>Can I get a second opinion?</summary><p>
Yes. Bring all your reports, scans and the notes from the doctor you saw. The doctor will examine you, go through them and tell you plainly what they think, including when the plan you have already been given is a good one.
            </p>
          </details>
        </div>{" "}<div className="reviewer" style={{ "gridColumn": "2" }}>
<img src="/images/doctors/dr-kanwal-jeet-singh.jpg" alt="" loading="lazy" width={1312} height={1199} /><div><b>Reviewed by Dr. Kanwal Jeet Singh and Dr. Nivedita Singh</b><small>Last reviewed November 2026</small></div>
        </div>
      </div>
    </section>{" "}<section>
<div className="wrap cta reveal">
<svg className="ecg" viewBox="0 0 520 60" aria-hidden="true">
<path pathLength="1" d="M0 34 H170 L184 34 L194 14 L206 54 L216 6 L228 46 L236 34 H330 L340 26 L350 34 H520" />
        </svg>{" "}<h2>{"Not sure where to "}<em>start</em>?</h2>{" "}<p className="lede">Send us a WhatsApp with your main problem. We will tell you which doctor to see.</p>{" "}<div className="hero-ctas">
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
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Services" }];
