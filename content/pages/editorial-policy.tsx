// Generated from resources/preview/editorial-policy.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { SITE } from "@/lib/site-config";
import Link from "next/link";

export default function EditorialPolicyBody(): JSX.Element {
  return (
    <>
<section className="p-hero solo legal" style={{ "paddingBottom": "clamp(20px,3vw,36px)" }}>
<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Legal and trust</span>{" "}<h1 style={{ "marginTop": "14px" }}>{"Editorial and medical "}<em>review</em>{" policy."}</h1>{" "}<p className="lede">
Last updated November 2026. This page is a template for the preview. The final text goes to the hospital's legal adviser before launch.
          </p>
        </div>
      </div>
    </section>{" "}<section className="sec-tight legal" style={{ "paddingTop": "0" }}>
<div className="wrap doc-grid no-aside">
<nav className="toc" aria-label="On this page">
<b>Contents</b><a href="#purpose">Purpose</a><a href="#writing">How we write</a><a href="#review">Medical review</a><a href="#sources">Sources</a><a href="#updates">Updates</a><a href="#images">Images</a><a href="#independence">Independence</a><a href="#contact">Contact</a>
        </nav>{" "}<article className="prose">
<h2 id="purpose">1. Why we publish health information</h2>{" "}<p>
Patients and families often have the same questions before and after a visit. Our pages answer those questions in plain words, so that you arrive prepared and know what to expect.
          </p>{" "}<h2 id="writing">2. How we write</h2>{" "}<ul>
<li>In plain English, at a level most adults can read easily.</li><li>Facts only. No claims of being the best, no guarantees of results, and no patient testimonials.</li><li>Clear about risks and about other options, including choosing not to have treatment.</li><li>Clear about when to seek urgent care.</li>
          </ul>{" "}<h2 id="review">3. Medical review</h2>{" "}<p>
Every page about a condition or treatment is reviewed before it is published. Gut and surgery pages are reviewed by Dr. Kanwal Jeet Singh. Pregnancy and women's health pages are reviewed by Dr. Nivedita Singh. The reviewer's name and the date of the last review appear at the end of each page.
          </p>{" "}<h2 id="sources">4. Sources we use</h2>{" "}<p>Pages are based on the doctors' clinical experience and on current guidance from recognised medical bodies.</p>{" "}<h2 id="updates">5. Keeping pages current</h2>{" "}<p>Each page is reviewed at least once a year, and sooner when guidance changes. If you find an error, tell us and we will check it.</p>{" "}<h2 id="images">6. Photos, illustrations and AI-generated images</h2>{" "}<ul>
<li>Photos of the hospital and doctors are real, unless marked otherwise.</li><li>Illustrations of the body are simplified and are not to scale.</li><li>
Some lifestyle images are generated with AI tools. They show no real patients, and each one is checked and approved by the doctors before use.
            </li><li>Any AI-assisted portrait of a doctor is made only with that doctor's written approval.</li><li>No patient photos are shown, and no images suggest the sex of an unborn baby.</li>
          </ul>{" "}<h2 id="independence">7. Independence</h2>{" "}<p>We do not accept payment or sponsorship for content. We do not name brands of medicines or devices.</p>{" "}<h2 id="contact">8. Report an error</h2>{" "}<p>{"To report an error or ask a question about a page: kanjeets@yahoo.com or " + SITE.phones[0].label + "."}</p>{" "}<p className="muted" style={{ "marginTop": "32px", "fontSize": "15px" }}>
{"Related: "}<Link href="/privacy-policy/">Privacy policy</Link>{" · "}<Link href="/terms-of-use/">Terms of use</Link>{" · "}<Link href="/medical-disclaimer/">Medical disclaimer</Link>{" · "}<Link href="/editorial-policy/">Editorial policy</Link>{" · "}<Link href="/patient-rights/">Patient rights</Link>{" · "}<Link href="/appointments-cancellations/">Appointments and cancellations</Link>{" · "}<Link href="/accessibility/">Accessibility</Link>
          </p>
        </article>
      </div>
    </section>
    </>
  );
}

// The trail Breadcrumbs renders; pageJsonLd mirrors it as BreadcrumbList.
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Editorial policy" }];
