// Generated from resources/preview/terms-of-use.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import Link from "next/link";
import { SITE } from "@/lib/site-config";

export default function TermsOfUseBody(): JSX.Element {
  return (
    <>
<section className="p-hero solo legal" style={{ "paddingBottom": "clamp(20px,3vw,36px)" }}>
<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Legal and trust</span>{" "}<h1 style={{ "marginTop": "14px" }}>{"Terms of "}<em>use</em>.</h1>{" "}<p className="lede">
Last updated November 2026. This page is a template for the preview. The final text goes to the hospital's legal adviser before launch.
          </p>
        </div>
      </div>
    </section>{" "}<section className="sec-tight legal" style={{ "paddingTop": "0" }}>
<div className="wrap doc-grid no-aside">
<nav className="toc" aria-label="On this page">
<b>Contents</b><a href="#about">About these terms</a><a href="#info">Information only</a><a href="#booking">Booking</a><a href="#use">Using the site</a><a href="#content">Content</a><a href="#links">Links</a><a href="#liability">Liability</a><a href="#law">Law</a><a href="#contact">Contact</a>
        </nav>{" "}<article className="prose">
<h2 id="about">1. About these terms</h2>{" "}<p>
These terms apply when you use www.healingtouchhospital.in. By using the site, you agree to them. If you do not agree, please do not use the site.
          </p>{" "}<h2 id="info">2. Information, not medical advice</h2>{" "}<p>
{"The site explains conditions and the care offered at Healing Touch Hospital. It is for general education and does not replace a consultation. Please read the "}<Link href="/medical-disclaimer/">medical disclaimer</Link>.
          </p>{" "}<h2 id="booking">3. Booking and messages</h2>{" "}<p>
{"Booking requests are made on WhatsApp or by phone. A request is confirmed only when the hospital replies with a time. Appointment times may change if a doctor is called to an emergency. See "}<Link href="/appointments-cancellations/">appointments and cancellations</Link>.
          </p><p>{"Do not use WhatsApp for emergencies. In an emergency, call "}<b>108</b>{" or "}<b>112</b>, or come to the hospital.</p>{" "}<h2 id="use">4. Using the site fairly</h2>{" "}<ul>
<li>Do not try to break, overload or gain access to parts of the site that are not public.</li><li>Do not copy the site's text, illustrations or photos for commercial use without written permission.</li><li>You may share links to pages, and print pages for your own use.</li>
          </ul>{" "}<h2 id="content">5. Ownership of content</h2>{" "}<p>
{"The text, illustrations, photos and logo belong to Healing Touch Hospital or are used with permission. Some images are AI-generated illustrations and are covered by our "}<Link href="/editorial-policy/">editorial policy</Link>.
          </p>{" "}<h2 id="links">6. Links to other sites</h2>{" "}<p>The site links to WhatsApp, Google Maps and other services. We are not responsible for the content or privacy practices of those sites.</p>{" "}<h2 id="liability">7. Limits of liability</h2>{" "}<p>
We work to keep the site accurate and up to date, but cannot promise it is free of errors at all times. To the extent the law allows, the hospital is not liable for loss caused by relying on the site instead of a consultation.
          </p>{" "}<h2 id="law">8. Governing law</h2>{" "}<p>These terms are governed by the laws of India. Courts in Jalandhar, Punjab, have jurisdiction.</p>{" "}<h2 id="contact">9. Contact</h2>{" "}<p>{"Questions about these terms: kanjeets@yahoo.com or " + SITE.phones[0].label + "."}</p>{" "}<p className="muted" style={{ "marginTop": "32px", "fontSize": "15px" }}>
{"Related: "}<Link href="/privacy-policy/">Privacy policy</Link>{" · "}<Link href="/terms-of-use/">Terms of use</Link>{" · "}<Link href="/medical-disclaimer/">Medical disclaimer</Link>{" · "}<Link href="/editorial-policy/">Editorial policy</Link>{" · "}<Link href="/patient-rights/">Patient rights</Link>{" · "}<Link href="/appointments-cancellations/">Appointments and cancellations</Link>{" · "}<Link href="/accessibility/">Accessibility</Link>
          </p>
        </article>
      </div>
    </section>
    </>
  );
}

// The trail Breadcrumbs renders; pageJsonLd mirrors it as BreadcrumbList.
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Terms of use" }];
