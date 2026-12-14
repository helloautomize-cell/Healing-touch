// Generated from resources/preview/hospital.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
/* eslint-disable @next/next/no-img-element */
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { SITE } from "@/lib/site-config";
import Link from "next/link";
import { Scene } from "@/components/illustrations";
import { mapsUrl } from "@/lib/site-config";
import { InstagramLink } from "@/components/ui/Instagram";

export default function HospitalBody(): JSX.Element {
  return (
    <>
<section className="p-hero">
<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">{"Since " + "May " + SITE.founded.year + " · Urban Estate, Jalandhar"}</span>{" "}<h1 style={{ "marginTop": "14px" }}>{"A small hospital. "}<em>Serious</em>{" care."}</h1>{" "}<p className="lede">
{"Healing Touch opened in " + "May " + SITE.founded.year + " at " + SITE.address.street + ", in " + SITE.address.area + ". It is small on purpose: two senior doctors, one building, and the operation theatre, labour room and high-care room a few steps apart."}
          </p>{" "}<div className="hero-ctas">
<Link className="btn primary" href="/contact/">
{"Plan your visit "}<span className="end">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </Link><a className="btn" href="#gallery">See the photos</a>
          </div>
        </div>{" "}<div className="ill"><Scene name="building" /></div>
      </div>
    </section>{" "}<div className="wrap">
<div className="facts" data-cascade="120">
<div>
<small>Caring here for</small><b><span data-years-since={`${SITE.founded.year}-${SITE.founded.month}`}>15</span>{" years"}</b><span>{"Open since " + "May " + SITE.founded.year}</span>
        </div>{" "}<div><small>Senior doctors</small><b><span data-count="2">2</span></b><span>Surgery and women's health</span></div>{" "}<div><small>Operation theatre</small><b>In-house</b><span>Next to the labour room</span></div>{" "}<div><small>High care</small><b>Monitored</b><span>Ventilator and monitors at the bed</span></div>
      </div>
    </div>{" "}<section>
<div className="wrap" style={{ "display": "grid", "gap": "clamp(64px,9vw,120px)" }}>
<div className="split">
<figure className="photo-r wipe para" style={{ "margin": "0" }}>
<img data-parallax="0.08" src="/images/clinic/theatre.jpg" alt="The operation theatre with overhead lights and monitors" loading="lazy" width={1400} height={933} />
          </figure>{" "}<div className="reveal rule-draw">
<span className="eyebrow">01 · Operation theatre</span><h2 style={{ "marginTop": "12px" }}>{"Where surgery "}<em>happens</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span><p className="lede" style={{ "marginTop": "14px" }}>
{"Keyhole and open surgery, "}<Link href="/services/endoscopy-colonoscopy-ercp/">endoscopy</Link>{" and caesarean sections are done here, with an anaesthesia workstation and monitors for every operation."}
            </p>
          </div>
        </div>{" "}<div className="split">
<div className="reveal rule-draw">
<span className="eyebrow">02 · High-care room</span><h2 style={{ "marginTop": "12px" }}>{"Close watch after "}<em>surgery</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span><p className="lede" style={{ "marginTop": "14px" }}>
A twin room with monitors and a ventilator, for patients who need closer care after an operation or in an emergency.
            </p>
          </div>{" "}<figure className="photo-r wipe para" style={{ "margin": "0" }}>
<img data-parallax="0.08" src="/images/clinic/high-care-room.jpg" alt="A twin high-care room with monitors and a ventilator" loading="lazy" width={1400} height={933} />
          </figure>
        </div>{" "}<div className="split">
<figure className="photo-r wipe para" style={{ "margin": "0", "aspectRatio": "4/4.6" }}>
<img data-parallax="0.08" src="/images/clinic/newborn-warmer-2.jpg" alt="A newborn warmer in the labour room" loading="lazy" style={{ "objectPosition": "50% 40%" }} width={933} height={1400} />
          </figure>{" "}<div className="reveal rule-draw">
<span className="eyebrow">03 · Labour room</span><h2 style={{ "marginTop": "12px" }}>{"Ready for the "}<em>first breath</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span><p className="lede" style={{ "marginTop": "14px" }}>The labour room is next to the operation theatre, with a newborn warmer ready for every birth.</p>
          </div>
        </div>{" "}<div className="split">
<div className="reveal rule-draw">
<span className="eyebrow">04 · Rooms and wards</span><h2 style={{ "marginTop": "12px" }}>{"Rest, with "}<em>family</em>{" close."}</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span><p className="lede" style={{ "marginTop": "14px" }}>Private rooms and a ward with curtained beds.</p>
          </div>{" "}<figure className="photo-r wipe para" style={{ "margin": "0", "aspectRatio": "4/4.6" }}>
<img data-parallax="0.08" src="/images/clinic/ward-curtains.jpg" alt="A ward with blue curtains between the beds" loading="lazy" style={{ "objectPosition": "50% 45%" }} width={933} height={1400} />
          </figure>
        </div>
      </div>
    </section>{" "}<section id="gallery" className="band sheet">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Walk through</span><h2>{"Every photo taken "}<em>here</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span><p className="muted">Real photos of Healing Touch Hospital. Pick a part of the hospital.</p>
        </div>{" "}<div className="filters" data-filter-group="#masonry" role="group" aria-label="Filter photos">
<button type="button" data-f="all" aria-pressed="true">All</button><button type="button" data-f="care" aria-pressed="false">Theatre and care</button><button type="button" data-f="rooms" aria-pressed="false">Rooms</button><button type="button" data-f="wait" aria-pressed="false">Reception and waiting</button><button type="button" data-f="out" aria-pressed="false">Outside</button>
        </div>{" "}<div className="masonry" id="masonry" data-cascade="70">
<figure data-cat="out">
<img src="/images/clinic/building-front.jpg" alt="The front of Healing Touch Hospital" loading="lazy" width={1400} height={933} /><figcaption>The building</figcaption>
          </figure>{" "}<figure data-cat="care">
<img src="/images/clinic/endoscopy-tower.jpg" alt="Endoscopy and keyhole surgery equipment" loading="lazy" width={733} height={1100} /><figcaption>Endoscopy equipment</figcaption>
          </figure>{" "}<figure data-cat="wait">
<img src="/images/clinic/waiting-colour.jpg" alt="Coloured chairs by a large window" loading="lazy" width={1400} height={933} /><figcaption>Waiting by the window</figcaption>
          </figure>{" "}<figure data-cat="rooms">
<img src="/images/clinic/ward-curtains.jpg" alt="A ward with curtained beds" loading="lazy" width={933} height={1400} /><figcaption>Ward</figcaption>
          </figure>{" "}<figure data-cat="care">
<img src="/images/clinic/theatre.jpg" alt="The operation theatre" loading="lazy" width={1400} height={933} /><figcaption>Operation theatre</figcaption>
          </figure>{" "}<figure data-cat="wait">
<img src="/images/clinic/reception.jpg" alt="The reception desk with a stone wall" loading="lazy" width={1100} height={733} /><figcaption>Reception</figcaption>
          </figure>{" "}<figure data-cat="care">
<img src="/images/clinic/newborn-warmer-2.jpg" alt="A newborn warmer" loading="lazy" width={933} height={1400} /><figcaption>Newborn warmer</figcaption>
          </figure>{" "}<figure data-cat="rooms">
<img src="/images/clinic/private-room.jpg" alt="A private room with a bed and television" loading="lazy" width={1100} height={733} /><figcaption>Private room</figcaption>
          </figure>{" "}<figure data-cat="out">
<img src="/images/clinic/entrance-sign.jpg" alt="The signboard and entrance" loading="lazy" width={1400} height={933} /><figcaption>The entrance</figcaption>
          </figure>{" "}<figure data-cat="care">
<img src="/images/clinic/high-care-room.jpg" alt="The high-care room" loading="lazy" width={1400} height={933} /><figcaption>High-care room</figcaption>
          </figure>{" "}<figure data-cat="care">
<img src="/images/clinic/ventilator-bedside.jpg" alt="A ventilator and monitor beside a high-care bed" loading="lazy" width={1280} height={853} /><figcaption>High-care bedside</figcaption>
          </figure>{" "}<figure data-cat="care">
<img src="/images/clinic/room-monitor.jpg" alt="A bed with a patient monitor on the wall rail" loading="lazy" width={853} height={1280} /><figcaption>Monitored room</figcaption>
          </figure>{" "}<figure data-cat="wait">
<img src="/images/clinic/consultation-office.jpg" alt="The consultation office" loading="lazy" width={1400} height={933} /><figcaption>Consultation office</figcaption>
          </figure>{" "}<figure data-cat="care">
<img src="/images/clinic/operation-theatre.jpg" alt="The operation theatre, second view" loading="lazy" width={733} height={1100} /><figcaption>Theatre, second view</figcaption>
          </figure>{" "}<figure data-cat="care">
<img src="/images/clinic/anaesthesia-workstation.jpg" alt="The anaesthesia workstation in the operation theatre" loading="lazy" width={853} height={1280} /><figcaption>Anaesthesia workstation</figcaption>
          </figure>{" "}<figure data-cat="wait">
<img src="/images/clinic/waiting-stone.jpg" alt="Steel chairs against a stone wall" loading="lazy" width={1400} height={933} /><figcaption>Waiting area</figcaption>
          </figure>{" "}<figure data-cat="rooms">
<img src="/images/clinic/ward.jpg" alt="A multi-bed ward" loading="lazy" width={1100} height={733} /><figcaption>Ward, second view</figcaption>
          </figure>{" "}<figure data-cat="rooms">
<img src="/images/clinic/twin-room.jpg" alt="A room with a patient bed and an attendant bed" loading="lazy" width={1280} height={853} /><figcaption>Twin room</figcaption>
          </figure>{" "}<figure data-cat="rooms">
<img src="/images/clinic/room-window.jpg" alt="A single room with a bed beside the window" loading="lazy" width={1280} height={853} /><figcaption>Room by the window</figcaption>
          </figure>{" "}<figure data-cat="rooms">
<img src="/images/clinic/room-single.jpg" alt="A single room with a bed and a bedside cabinet" loading="lazy" width={1280} height={853} /><figcaption>Single room</figcaption>
          </figure>
        </div>
      </div>
    </section>{" "}<section className="sec-tight">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Your stay</span><h2>{"From admission to "}<em>going home</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span><p className="lede">What a planned admission usually looks like.</p>
        </div>{" "}<ol className="recover" data-cascade="120">
<li><small>Arrive</small><b>At reception</b><p>Bring your file, a photo ID and your insurance papers. You are shown to your room or ward.</p></li><li>
<small>Before surgery</small><b>Checks and consent</b><p>Your doctor explains the operation again, answers questions and takes your written consent.</p>
          </li><li><small>Each day</small><b>Your doctor visits</b><p>The doctor who treats you sees you on rounds and tells you how you are doing.</p></li><li><small>Going home</small><b>Papers and a plan</b><p>A discharge summary, your medicines, care of the wound and a follow-up date.</p></li>
        </ol>
      </div>
    </section>{" "}<section className="band sheet ">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Pack for admission</span><h2>{"What to "}<em>bring</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="chk-grid three" data-cascade="110">
<div className="chk">
<b>Papers</b><ul><li>All reports, scans and the doctor's notes</li><li>Photo ID for the patient and attendant</li><li>Insurance card and policy papers</li></ul>
          </div><div className="chk">
<b>For the patient</b><ul><li>Loose, comfortable clothes</li><li>Slippers, toiletries, a towel</li><li>Medicines you take, in their strips</li></ul>
          </div><div className="chk avoid">
<b>Leave at home</b><ul><li>Jewellery and valuables</li><li>Large amounts of cash</li><li>Food from outside, unless the doctor allows it</li></ul>
          </div>
        </div>{" "}<figure className="img-slot shoot reveal" style={{ "--ar": "16/9" }}>
<div className="img-slot-in">
<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg><b>Photo to take on shoot day · SHOOT-04</b><span>The pharmacy or lab counter, if there is one in the building, with no faces</span>
          </div><figcaption>In the building.</figcaption>
        </figure>
      </div>
    </section>{" "}<section>
<div className="wrap split" style={{ "alignItems": "start" }}>
<div className="sec-head reveal rule-draw" style={{ "margin": "0" }}>
<span className="eyebrow">Good to know</span><h2>{"Before you "}<em>arrive</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="faq-list" data-cascade="80">
<details name="faq" open>
<summary>Are scans like CT and MRI done here?</summary><p>CT and MRI are arranged at a centre nearby when you need them.</p>
          </details>{" "}<details name="faq"><summary>Is the hospital open at night?</summary><p>{" For a medical emergency, call 108 or 112."}</p></details>{" "}<details name="faq"><summary>Is there parking?</summary><p>{" The entrance is on the ground floor."}</p></details>{" "}<details name="faq"><summary>Can a family member stay with the patient?</summary><p>One attendant can usually stay.</p></details>{" "}<details name="faq">
<summary>Are meals provided?</summary><p>{" The doctor or nurses will tell you what the patient can eat after surgery."}</p>
          </details>{" "}<details name="faq">
<summary>Is cashless insurance accepted?</summary><p>{" Bring your insurance card and policy papers, and ask at reception before admission."}</p>
          </details>
        </div>
      </div>
    </section>{" "}<section>
<div className="wrap cta reveal">
<svg className="ecg" viewBox="0 0 520 60" aria-hidden="true">
<path pathLength="1" d="M0 34 H170 L184 34 L194 14 L206 54 L216 6 L228 46 L236 34 H330 L340 26 L350 34 H520" />
        </svg>{" "}<h2>{"Come and "}<em>see</em>{" us."}</h2>{" "}<p className="lede">{SITE.address.street + ", near the petrol pump, " + SITE.address.area + ", Jalandhar."}</p>{" "}<p style={{ "fontSize": "15px", "color": "var(--ink-2)" }}>
{"Travelling in for care? "}<Link href="/outside-jalandhar/">Plan the trip from outside Jalandhar</Link>.
        </p>{" "}<div className="hero-ctas">
<Link className="btn primary" href="/contact/">
{"Plan your visit "}<span className="end">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><a className="btn" href={mapsUrl("dir")} target="_blank" rel="noopener">Get directions</a>
        </div>{" "}{SITE.profiles.instagram ? <p className="ig-note">{"Or see the hospital on Instagram: "}<InstagramLink /></p> : null}
      </div>
    </section>
    </>
  );
}

// The trail Breadcrumbs renders; pageJsonLd mirrors it as BreadcrumbList.
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "The hospital" }];
