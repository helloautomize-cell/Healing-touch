// Generated from resources/preview/accessibility.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { SITE } from "@/lib/site-config";
import Link from "next/link";

export default function AccessibilityBody(): JSX.Element {
  return (
    <>
<section className="p-hero solo legal" style={{ "paddingBottom": "clamp(20px,3vw,36px)" }}>
<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Legal and trust</span>{" "}<h1 style={{ "marginTop": "14px" }}>{"Accessibility "}<em>statement</em>.</h1>{" "}<p className="lede">
Last updated November 2026. This page is a template for the preview. The final text goes to the hospital's legal adviser before launch.
          </p>
        </div>
      </div>
    </section>{" "}<section className="sec-tight legal" style={{ "paddingTop": "0" }}>
<div className="wrap doc-grid no-aside">
<nav className="toc" aria-label="On this page">
<b>Contents</b><a href="#aim">Our aim</a><a href="#standard">Standard</a><a href="#features">What we do</a><a href="#limits">Known limits</a><a href="#help">Getting help</a><a href="#feedback">Feedback</a>
        </nav>{" "}<article className="prose">
<h2 id="aim">1. Our aim</h2>{" "}<p>
We want every patient and family member to be able to use this website, including people who use a screen reader, magnification, a keyboard, or voice control.
          </p>{" "}<h2 id="standard">2. The standard we follow</h2>{" "}<p>The site is built to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. November 2026</p>{" "}<h2 id="features">3. What we have done</h2>{" "}<ul>
<li>Body text is at least 17 pixels, with strong contrast between text and background.</li><li>A text size switch (A and A+) at the top of every page makes all text larger, and remembers your choice.</li><li>Buttons and links are at least 48 pixels tall, so they are easy to tap.</li><li>Every page works with a keyboard, with a clear focus outline and a skip-to-content link.</li><li>Images have text descriptions, and decorative drawings are hidden from screen readers.</li><li>Motion is reduced or switched off when your device asks for less motion.</li><li>Headings, lists and landmarks are marked up so that screen readers can move through a page.</li>
          </ul>{" "}<h2 id="limits">4. Known limits</h2>{" "}<ul>
<li>The Google map is provided by Google and may not be fully accessible. The address and directions are also given as text.</li><li>Some PDF reports, if added later, may not be fully accessible. Ask us for another format.</li><li>The site is in English. A Punjabi and Hindi version is planned.</li>
          </ul>{" "}<h2 id="help">5. Getting help</h2>{" "}<p>
{"If any part of the site is hard to use, call " + SITE.phones[0].label + " or send a WhatsApp message, and we will help you book or find the information you need."}
          </p>{" "}<h2 id="feedback">6. Tell us about a problem</h2>{" "}<p>Please tell us which page and what went wrong: kanjeets@yahoo.com. We aim to reply within a few hours.</p>{" "}<p className="muted" style={{ "marginTop": "32px", "fontSize": "15px" }}>
{"Related: "}<Link href="/privacy-policy/">Privacy policy</Link>{" · "}<Link href="/terms-of-use/">Terms of use</Link>{" · "}<Link href="/medical-disclaimer/">Medical disclaimer</Link>{" · "}<Link href="/editorial-policy/">Editorial policy</Link>{" · "}<Link href="/patient-rights/">Patient rights</Link>{" · "}<Link href="/appointments-cancellations/">Appointments and cancellations</Link>{" · "}<Link href="/accessibility/">Accessibility</Link>
          </p>
        </article>
      </div>
    </section>
    </>
  );
}

// The trail Breadcrumbs renders; pageJsonLd mirrors it as BreadcrumbList.
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Accessibility" }];
