// Generated from resources/preview/outside-jalandhar.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import Link from "next/link";
import { SITE } from "@/lib/site-config";
import { mapsUrl } from "@/lib/site-config";

export default function OutsideJalandharBody(): JSX.Element {
  return (
    <>
<section className="p-hero solo legal" style={{ "paddingBottom": "clamp(20px,3vw,36px)" }}>
<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Plan your visit</span>{" "}<h1 style={{ "marginTop": "14px" }}>{"Coming from outside "}<em>Jalandhar</em>.</h1>{" "}<p className="lede">
Patients come to Healing Touch from across Punjab, Himachal Pradesh and Jammu and Kashmir. Message us on WhatsApp before you travel, and we will help you plan the visit.
          </p>
        </div>
      </div>
    </section>{" "}<section className="sec-tight legal" style={{ "paddingTop": "0" }}>
<div className="wrap doc-grid no-aside">
<nav className="toc" aria-label="On this page">
<b>Contents</b><a href="#before">Before you travel</a><a href="#day">On the day</a><a href="#stay">Staying overnight</a><a href="#after">After you go home</a><a href="#faq">Questions</a>
        </nav>{" "}<article className="prose">
<h2 id="before">Before you travel</h2>{" "}<ul>
<li>
<b>Message us on WhatsApp first.</b>{" Send your reports and scans, tell us your symptoms, and we will confirm a day and time that suits the doctor."}
            </li>{" "}<li><b>Come early if you may need tests.</b>{" Morning visits leave room for an ultrasound or blood tests the same day."}</li>{" "}<li><b>Bring all your old reports.</b>{" Scans, prescriptions and discharge papers help and are not repeated."}</li>
          </ul>{" "}<h2 id="day">On the day</h2>{" "}<p>
{"The "}<Link href="/hospital/">hospital</Link>{" is at " + SITE.address.street + ", near the petrol pump, " + SITE.address.area + ", Jalandhar. The hospital is open 24 hours, every day."}
          </p>{" "}<p><a href={mapsUrl("dir")} target="_blank" rel="noopener">Get directions on Google Maps</a></p>{" "}<h2 id="stay">Staying overnight</h2>{" "}<p>
For a consultation most patients go home the same day. If tests, a procedure or an early-morning review makes a stay sensible, ask us on WhatsApp and we will suggest places to stay near the hospital.
          </p>{" "}<h2 id="after">After you go home</h2>{" "}<p>
You leave with a plan and a next date. Questions and new reports can be sent on WhatsApp or by call, so many follow-up questions do not need another trip.
          </p>{" "}<h2 id="faq">Questions</h2>{" "}<div className="faq-list">
<details name="faq" open>
<summary>Can I send reports before I travel?</summary><p>
Yes. Send your reports and scans on WhatsApp before you travel. The doctor looks at them and tells you what to expect, so the trip is not wasted.
              </p>
            </details>{" "}<details name="faq">
<summary>Do I need to stay overnight?</summary><p>For a consultation, most patients go home the same day. If tests or a procedure are planned, we tell you in advance so you can arrange a stay.</p>
            </details>{" "}<details name="faq">
<summary>Can follow-up be done on WhatsApp?</summary><p>Yes. After you go home, questions and reports can be sent on WhatsApp or by call.</p>
            </details>
          </div>{" "}<p className="muted" style={{ "marginTop": "32px", "fontSize": "15px" }}>
{"Related: "}<Link href="/contact/">Contact and book</Link>{" · "}<Link href="/services/">Services</Link>{" · "}<Link href="/doctors/">Doctors</Link>
          </p>
        </article>
      </div>
    </section>
    </>
  );
}

// The trail Breadcrumbs renders; pageJsonLd mirrors it as BreadcrumbList.
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Coming from outside Jalandhar" }];
