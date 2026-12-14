// Generated from resources/preview/contact.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
/* eslint-disable @next/next/no-img-element */
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { bookAction } from "@/lib/actions";
import { SITE } from "@/lib/site-config";
import { bookUrl } from "@/lib/whatsapp";
import Link from "next/link";
import { Scene } from "@/components/illustrations";
import LazyMap from "@/components/site/LazyMap";
import { mapsUrl } from "@/lib/site-config";
import { InstagramLink } from "@/components/ui/Instagram";

export default function ContactBody(): JSX.Element {
  return (
    <>
<section className="p-hero solo" style={{ "paddingBottom": "clamp(24px,3vw,40px)" }}>
<span className="blob" style={{ "width": "360px", "height": "360px", "background": "#49AE6E", "right": "8%", "top": "-20px", "opacity": ".18" }} />{" "}<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Book · Call · Visit</span>{" "}<h1 style={{ "marginTop": "14px", "maxWidth": "16ch" }}>{"Start with a "}<em>conversation</em>.</h1>{" "}<p className="lede">Fill in a few details and your message opens in WhatsApp, ready to send. We reply to confirm a time.</p>
        </div>
      </div>
    </section>{" "}<section id="book" className="sec-tight" style={{ "paddingTop": "0" }}>
<div className="wrap book-grid">
<div className="reveal">
<form className="form" id="bookForm" noValidate action={bookAction}>
<input type="text" name="company" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" /><div className="row">
<label>Patient's name<input name="name" autoComplete="name" required /><span className="err" id="err-name" role="alert" /></label>{" "}<label>
Mobile number<input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" required /><span className="err" id="err-phone" role="alert" />
              </label>
            </div>{" "}<div className="row">
<label>Age<input name="age" type="number" min="0" max="120" inputMode="numeric" required /><span className="err" id="err-age" role="alert" /></label>{" "}<label>Age in<select name="ageUnit"><option>Years</option><option>Months</option></select></label>
            </div>{" "}<div className="row">
<label>
Which doctor<select name="unit">
<option>Dr. Kanwal Jeet Singh, gut unit</option><option>Dr. Nivedita Singh, women's unit</option><option>Not sure, please advise</option>
                </select>
              </label>{" "}<label>
Reason for visit<select name="reason">
<option value="">Choose one</option><optgroup label="Gut unit">
<option>Gallbladder stones</option><option>Hernia repair</option><option>Piles, fissure or fistula</option><option>Endoscopy or colonoscopy</option><option>Appendix</option><option>GI cancer surgery</option><option>Thyroid or breast surgery</option>
                  </optgroup><optgroup label="Women's unit">
<option>Pregnancy care</option><option>High-risk pregnancy</option><option>Fibroids, cysts or gynae surgery</option><option>Help to conceive</option>
                  </optgroup><optgroup label="Other"><option>Not sure, please advise</option><option>Something else</option></optgroup>
                </select><span className="err" id="err-reason" role="alert" />
              </label>
            </div>{" "}<div className="row">
<label>
Preferred day<select name="day">
<option value="">Any day</option><option>Monday</option><option>Tuesday</option><option>Wednesday</option><option>Thursday</option><option>Friday</option><option>Saturday</option>
                </select><span className="err" id="err-day" role="alert" />
              </label>{" "}<label>
Preferred time<select name="slot">
<option value="">Any time</option><option>Morning</option><option>Afternoon</option><option>Evening</option><option>Night</option>
                </select>
              </label>
            </div>{" "}<label>City or town (optional)<input name="city" autoComplete="address-level2" placeholder="For example: Phagwara or Kartarpur" /></label>{" "}<label>What is the problem? (optional)<textarea name="note" rows={3} placeholder="For example: pain after meals for three weeks" /></label>{" "}<label className="check"><input type="checkbox" name="under18" />The patient is under 18, so a parent or guardian is booking.</label>{" "}<span className="err" id="err-under18" role="alert" />{" "}<div id="guardianRow" hidden>
<label>Guardian's name<input name="guardian" autoComplete="off" /><span className="err" id="err-guardian" role="alert" /></label>{" "}<p className="muted" style={{ "margin": "0", "fontSize": "15px" }}>
As the patient's parent or guardian you agree to be contacted about this appointment.
              </p>
            </div>{" "}<label className="check">
<input type="checkbox" name="consent" />I agree that Healing Touch Hospital may contact me on WhatsApp about this appointment. My details are used only for booking, as set out in the privacy policy.
            </label>{" "}<span className="err" id="err-consent" role="alert" />{" "}<button className="btn primary" type="submit" style={{ "justifySelf": "start" }}>
{"Continue on WhatsApp "}<span className="end">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </button>{" "}<p className="muted" style={{ "margin": "0", "fontSize": "15px" }}>
{"Please do not send medical emergencies here. Call "}<b>108</b>{" or "}<b>112</b>.
            </p>
          </form>{" "}<div className="sent" id="bookSent" hidden tabIndex={-1}>
<svg className="tick" viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="34" /><path pathLength="1" d="M22 37 L32 47 L51 27" /></svg>{" "}<h2 style={{ "fontSize": "32px" }}>{"Almost "}<em>done</em>.</h2>{" "}<p className="muted" style={{ "margin": "0" }}>Your message is ready. Tap below to open WhatsApp and press send.</p>{" "}<a className="btn primary" id="bookSend" href={bookUrl()} target="_blank" rel="noopener">
{"Open WhatsApp "}<span className="end">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </a><p className="muted" style={{ margin: 0, fontSize: "15px" }}>Press Send in WhatsApp to request your appointment. The team will confirm your time by WhatsApp or phone.</p><button type="button" className="btn" data-edit-book>Edit details</button><p className="muted" style={{ margin: 0, fontSize: "15px" }}>No WhatsApp? <a href={"tel:" + SITE.phones[0].tel}>Call {SITE.phones[0].label}</a></p>
          </div>
        </div>{" "}<div>
<figure className="photo-r wipe para" style={{ "margin": "0" }}>
<img data-parallax="0.06" src="/images/clinic/entrance-sign.jpg" alt="The signboard and entrance of Healing Touch Hospital" loading="lazy" width={1400} height={933} />
          </figure>{" "}<div className="info-list" data-cascade="90">
<div>
<small>Address</small><span>{SITE.address.street + ", near the petrol pump, " + SITE.address.area + ", next to Chopra Dry Cleaners, Jalandhar, Punjab 144022"}</span>
            </div>{" "}<div>
<small>OPD</small><span>
Open 24 hours<br /><span className="status" style={{ "marginTop": "8px" }}><span className="dot" /><strong>Open now</strong><span>Open 24 hours</span></span>
              </span>
            </div>{" "}<div>
<small>Phone</small><span><a href={"tel:"+SITE.phones[0].tel}>{SITE.phones[0].label}</a><br /><a href={"tel:"+SITE.phones[1].tel}>{SITE.phones[1].label}</a></span>
            </div>{" "}{SITE.profiles.instagram ? <div><small>Instagram</small><span><InstagramLink /></span></div> : null}{" "}<div><small>Emergency</small><span style={{ "color": "var(--alert)", "fontWeight": "600" }}>Medical emergency? Call 108 or 112</span></div>
          </div>
        </div>
      </div>
    </section>{" "}<section className="band sheet">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Plan your visit</span><h2>{"What to "}<em>bring</em>, and when to come.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="steps" data-cascade="160">
<div className="step tilt">
<span className="num">BEFORE</span><svg viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z" /><path d="M8 10h8" /></svg><h3>Message us</h3><p>Book on WhatsApp or call. Send photos of old reports if you like, so the doctor can read them first.</p>
          </div>{" "}<div className="step tilt">
<span className="num">BRING</span><svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z" /><path d="M15 3v4h4M9 12h6M9 16h6" /></svg><h3>Your papers</h3><p>Every report, scan and prescription, a list of your medicines, and a photo ID.</p>
          </div>{" "}<div className="step tilt">
<span className="num">FASTING</span><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg><h3>For tests</h3><p>If you may need a scope or a blood test, ask when you book whether to come fasting.</p>
          </div>{" "}<div className="step tilt">
<span className="num">AFTER</span><svg viewBox="0 0 24 24"><path d="M4 12l5 5L20 6" /></svg><h3>Follow-up</h3><p>You leave with a plan and a next date. Questions later? Call or WhatsApp.</p>
          </div>
        </div>
      </div>
    </section>{" "}<section>
<div className="wrap split">
<div className="reveal rule-draw">
<span className="eyebrow">Coming from outside Jalandhar</span>{" "}<h2 style={{ "marginTop": "12px" }}>{"Travelling in for "}<em>care</em>?</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>{" "}<p className="lede" style={{ "marginTop": "14px" }}>Patients come to Healing Touch from across Punjab, Himachal Pradesh and Jammu and Kashmir.</p>{" "}<ul className="prose" style={{ "paddingLeft": "1.2em", "marginTop": "12px" }}>
<li>Message us before you travel, so the doctor is in when you arrive.</li>{" "}<li>Come early in the day if you may need tests.</li>{" "}<li>Bring all your old reports, so nothing has to be repeated.</li>
          </ul>{" "}<p style={{ "marginTop": "12px" }}><Link className="link" href="/outside-jalandhar/">Plan the trip: coming from outside Jalandhar</Link></p>
        </div>{" "}<div className="ill" style={{ "maxWidth": "380px", "justifySelf": "center", "width": "100%" }}><Scene name="pin" /></div>
      </div>
    </section>{" "}<section className="sec-tight">
<div className="wrap split" style={{ "alignItems": "start" }}>
<div className="sec-head reveal rule-draw" style={{ "margin": "0" }}>
<span className="eyebrow">Hours</span><h2>{"When to "}<em>come in</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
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
      </div>
    </section>{" "}<section className="band sheet ">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Getting here</span><h2>{"Finding "}<em>Golden Avenue</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="mini-facts" data-cascade="100">
<div>
<small>By car</small><b>{SITE.address.area}</b><p>{"Head for " + SITE.address.area + ", then Golden Avenue, Phase 2. Look for the petrol pump."}</p>
          </div><div>
<small>By auto or cab</small><b>From the bus stand or station</b><p>Auto-rickshaws and cabs go to Urban Estate. Ask for Golden Avenue, near the petrol pump.</p>
          </div><div>
<small>Landmarks</small><b>You are close when you see</b><p>The petrol pump, then Chopra Dry Cleaners next door. The hospital signboard is at the entrance.</p>
          </div>
        </div>{" "}<p style={{ "marginTop": "14px" }}><Link className="link" href="/hospital/">Inside the hospital: the units, rooms and theatre</Link></p>{" "}<figure className="photo-c wipe">
<img src="/images/clinic/exterior-from-road.jpg" alt="The Healing Touch Hospital building seen from the road, with the signboard naming both units" loading="lazy" style={{ "objectPosition": "50% 45%" }} width={1280} height={853} /><figcaption>The entrance, from the road.</figcaption>
        </figure>
      </div>
    </section>{" "}<section>
<div className="wrap split" style={{ "alignItems": "start" }}>
<div className="sec-head reveal rule-draw" style={{ "margin": "0" }}>
<span className="eyebrow">Booking questions</span><h2>{"Before you "}<em>message us</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="faq-list" data-cascade="80">
<details name="faq" open>
<summary>How soon will you reply?</summary><p>We reply during OPD hours to confirm a time. For anything urgent, call the hospital, and in an emergency call 108 or 112.</p>
          </details><details name="faq">
<summary>I do not use WhatsApp. Can I still book?</summary><p>{"Yes. Call " + SITE.phones[0].label + " and the reception will book a time for you."}</p>
          </details><details name="faq">
<summary>Can I book for a family member?</summary><p>Yes. Enter the patient's name in the form, and your own number if you will be coming with them.</p>
          </details><details name="faq">
<summary>Can I send reports before the visit?</summary><p>Yes. Send clear photos of old reports on WhatsApp after you book, so the doctor can read them first. Bring the originals to the visit too.</p>
          </details><details name="faq">
<summary>How do I change or cancel?</summary><p>Message or call us as early as you can, and we will give the time to someone else.</p>
          </details>
        </div>
      </div>
    </section>{" "}<section id="visit" style={{ "paddingTop": "0" }}>
<div className="wrap visit">
<LazyMap />{" "}<div className="visit-copy reveal">
<span className="eyebrow">Find us</span>{" "}<h2>{SITE.address.street + ", "}<em>Jalandhar</em></h2>{" "}<p style={{ "color": "var(--ink-2)" }}>{"Near the petrol pump, " + SITE.address.area + ", next to Chopra Dry Cleaners."}</p>{" "}<div className="hero-ctas">
<a className="btn primary" href={mapsUrl("dir")} target="_blank" rel="noopener">
{"Get directions "}<span className="end">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </a><a className="btn" href={"tel:"+SITE.phones[0].tel}>Call</a>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}

// The trail Breadcrumbs renders; pageJsonLd mirrors it as BreadcrumbList.
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Contact and book" }];
