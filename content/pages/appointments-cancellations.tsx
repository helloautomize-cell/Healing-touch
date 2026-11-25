// Generated from resources/preview/appointments-cancellations.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { SITE } from "@/lib/site-config";
import Link from "next/link";

export default function AppointmentsCancellationsBody(): JSX.Element {
  return (
    <>
<section className="p-hero solo legal" style={{ "paddingBottom": "clamp(20px,3vw,36px)" }}>
<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Legal and trust</span>{" "}<h1 style={{ "marginTop": "14px" }}>{"Appointments, cancellations and "}<em>refunds</em>.</h1>{" "}<p className="lede">
Last updated November 2026. This page is a template for the preview. The final text goes to the hospital's legal adviser before launch.
          </p>
        </div>
      </div>
    </section>{" "}<section className="sec-tight legal" style={{ "paddingTop": "0" }}>
<div className="wrap doc-grid no-aside">
<nav className="toc" aria-label="On this page">
<b>Contents</b><a href="#book">Booking</a><a href="#hours">Hours</a><a href="#change">Changes</a><a href="#delays">Delays</a><a href="#payment">Payment</a><a href="#refunds">Refunds</a><a href="#insurance">Insurance</a>
        </nav>{" "}<article className="prose">
<h2 id="book">1. How to book</h2>{" "}<p>
{"Book on WhatsApp at " + SITE.phones[0].label + ", or call " + SITE.phones[0].label + " or " + SITE.phones[1].label + ". Tell us your name, the doctor you want to see, and a time that suits you. Your appointment is confirmed when we reply with a time."}
          </p>{" "}<h2 id="hours">2. OPD hours</h2>{" "}<p>{"Outpatient hours are shown on the "}<Link href="/contact/">contact page</Link>. Emergencies are seen at any time.</p>{" "}<h2 id="change">3. Changing or cancelling</h2>{" "}<p>
To change or cancel, send a WhatsApp message or call as early as you can, so that the time can be given to another patient. There is no charge for changing or cancelling.
          </p>{" "}<h2 id="delays">4. If the doctor is delayed</h2>{" "}<p>
Our doctors are surgeons and obstetricians, and an emergency or a delivery can delay the clinic. If that happens, we will tell you as soon as we can and offer another time.
          </p>{" "}<h2 id="payment">5. Fees and payment</h2>{" "}<p>Consultation fees are paid at the hospital. Estimates for surgery or a stay are given in writing before admission.</p>{" "}<h2 id="refunds">6. Refunds</h2>{" "}<p>
{" If an advance has been paid and the hospital cancels, the full amount is refunded. Refunds go back to the original payment method within a few working days."}
          </p>{" "}<h2 id="insurance">7. Insurance and schemes</h2>{" "}<p>Ask the front desk about cashless insurance and government schemes before admission.</p>{" "}<p className="muted" style={{ "marginTop": "32px", "fontSize": "15px" }}>
{"Related: "}<Link href="/privacy-policy/">Privacy policy</Link>{" · "}<Link href="/terms-of-use/">Terms of use</Link>{" · "}<Link href="/medical-disclaimer/">Medical disclaimer</Link>{" · "}<Link href="/editorial-policy/">Editorial policy</Link>{" · "}<Link href="/patient-rights/">Patient rights</Link>{" · "}<Link href="/appointments-cancellations/">Appointments and cancellations</Link>{" · "}<Link href="/accessibility/">Accessibility</Link>
          </p>
        </article>
      </div>
    </section>
    </>
  );
}

// The trail Breadcrumbs renders; pageJsonLd mirrors it as BreadcrumbList.
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Appointments and cancellations" }];
