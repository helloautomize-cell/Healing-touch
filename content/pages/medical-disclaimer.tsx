// Generated from resources/preview/medical-disclaimer.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { SITE } from "@/lib/site-config";
import Link from "next/link";

export default function MedicalDisclaimerBody(): JSX.Element {
  return (
    <>
<section className="p-hero solo legal" style={{ "paddingBottom": "clamp(20px,3vw,36px)" }}>
<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Legal and trust</span>{" "}<h1 style={{ "marginTop": "14px" }}>{"Medical "}<em>disclaimer</em>.</h1>{" "}<p className="lede">
Last updated November 2026. This page is a template for the preview. The final text goes to the hospital's legal adviser before launch.
          </p>
        </div>
      </div>
    </section>{" "}<section className="sec-tight legal" style={{ "paddingTop": "0" }}>
<div className="wrap doc-grid no-aside">
<nav className="toc" aria-label="On this page">
<b>Contents</b><a href="#education">For education</a><a href="#no-advice">Not personal advice</a><a href="#emergency">Emergencies</a><a href="#review">How we review</a><a href="#images">Images</a><a href="#contact">Contact</a>
        </nav>{" "}<article className="prose">
<h2 id="education">1. For education</h2>{" "}<p>
The information on this website explains health conditions and the care offered at Healing Touch Hospital, Jalandhar. It is written for general education.
          </p>{" "}<h2 id="no-advice">2. Not personal medical advice</h2>{" "}<p>
Nothing on this website replaces a consultation. Only a doctor who has examined you can advise on your diagnosis and treatment. Do not start, stop or change any treatment because of something you read here.
          </p>{" "}<h2 id="emergency">3. Emergencies</h2>{" "}<p>{"In a medical emergency, call "}<b>108</b>{" or "}<b>112</b>, or go to the nearest hospital. Do not use WhatsApp booking for emergencies.</p>{" "}<h2 id="review">4. How we review content</h2>{" "}<p>
Each page about a condition or treatment is reviewed by Dr. Kanwal Jeet Singh or Dr. Nivedita Singh, and shows the date it was last reviewed. Medical knowledge changes, and we update pages when it does.
          </p>{" "}<h2 id="images">5. Illustrations and photos</h2>{" "}<p>
Illustrations of the body are simplified and are not to scale. Photos of the hospital were taken at Healing Touch Hospital. Some lifestyle images are AI-generated and approved by the doctors. No patient photos are shown.
          </p>{" "}<h2 id="contact">6. Contact</h2>{" "}<p>{"Questions about this page: write to kanjeets@yahoo.com or call " + SITE.phones[0].label + "."}</p>{" "}<p>{"How pages are written and reviewed is set out in our "}<Link href="/editorial-policy/">editorial and medical review policy</Link>.</p>{" "}<p className="muted" style={{ "marginTop": "32px", "fontSize": "15px" }}>
{"Related: "}<Link href="/privacy-policy/">Privacy policy</Link>{" · "}<Link href="/terms-of-use/">Terms of use</Link>{" · "}<Link href="/editorial-policy/">Editorial policy</Link>{" · "}<Link href="/patient-rights/">Patient rights</Link>{" · "}<Link href="/appointments-cancellations/">Appointments and cancellations</Link>{" · "}<Link href="/accessibility/">Accessibility</Link>
          </p>
        </article>
      </div>
    </section>
    </>
  );
}

// The trail Breadcrumbs renders; pageJsonLd mirrors it as BreadcrumbList.
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Medical disclaimer" }];
