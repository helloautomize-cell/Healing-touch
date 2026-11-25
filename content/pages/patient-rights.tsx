// Generated from resources/preview/patient-rights.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { Confirm } from "@/components/ui/Confirm";
import Link from "next/link";

export default function PatientRightsBody(): JSX.Element {
  return (
    <>
<section className="p-hero solo legal" style={{ "paddingBottom": "clamp(20px,3vw,36px)" }}>
<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Legal and trust</span>{" "}<h1 style={{ "marginTop": "14px" }}>{"Patient rights and "}<em>responsibilities</em>.</h1>{" "}<p className="lede">
Last updated November 2026. This page is a template for the preview. The final text goes to the hospital's legal adviser before launch.
          </p>
        </div>
      </div>
    </section>{" "}<section className="sec-tight legal" style={{ "paddingTop": "0" }}>
<div className="wrap doc-grid no-aside">
<nav className="toc" aria-label="On this page">
<b>Contents</b><a href="#intro">About this page</a><a href="#rights">Your rights</a><a href="#resp">Your responsibilities</a><a href="#law">The law</a><a href="#complaints">Complaints</a>
        </nav>{" "}<article className="prose">
<h2 id="intro">1. About this page</h2>{" "}<p>Healing Touch Hospital follows the Charter of Patients' Rights published by the Ministry of Health and Family Welfare, Government of India.</p>{" "}<h2 id="rights">2. Your rights</h2>{" "}<ul>
<li>To information about your illness, the tests and treatment advised, and the expected costs.</li><li>To see and receive copies of your medical records and test reports.</li><li>To emergency care, regardless of your ability to pay in advance.</li><li>To give or refuse informed consent before any major test or treatment.</li><li>To privacy, confidentiality and dignity, including a female attendant during examination of a woman by a male doctor.</li><li>To a second opinion, and to the records you need for it.</li><li>To clear rates for services, and an itemised bill.</li><li>To choose where you buy medicines and get tests done.</li><li>To care without discrimination on grounds of illness, religion, caste, gender, age or any other reason.</li><li>To safety and good-quality care.</li><li>To be discharged, or the body of a relative released, without being held back over a billing dispute.</li><li>To be heard, and to have a complaint answered.</li>
          </ul>{" "}<h2 id="resp">3. Your responsibilities</h2>{" "}<ul>
<li>Give full and honest information about your health, medicines and allergies.</li><li>Follow the treatment plan you agreed to, or tell the doctor if you want to change it.</li><li>Treat staff and other patients with respect. Violence or abuse is not tolerated.</li><li>Follow the hospital's rules on visitors, hygiene and smoking.</li><li>Settle bills as agreed.</li><li>Respect the privacy of other patients. Do not photograph or record other patients or staff.</li>
          </ul>{" "}<h2 id="law">4. Laws we follow</h2>{" "}<p>
{"Sex determination and sex selection are not done at this centre. They are punishable under the PC&PNDT Act, 1994. "}<Confirm>"PC&PNDT registration number"</Confirm>
          </p><p>The hospital is registered as a clinical establishment.</p>{" "}<h2 id="complaints">5. Raising a concern</h2>{" "}<p>
If you are unhappy with any part of your care, speak to the staff on duty or ask for the hospital administrator. You can also write to kanjeets@yahoo.com. We will acknowledge your concern within a few working days and reply in full within a few working days.
          </p>{" "}<p className="muted" style={{ "marginTop": "32px", "fontSize": "15px" }}>
{"Related: "}<Link href="/privacy-policy/">Privacy policy</Link>{" · "}<Link href="/terms-of-use/">Terms of use</Link>{" · "}<Link href="/medical-disclaimer/">Medical disclaimer</Link>{" · "}<Link href="/editorial-policy/">Editorial policy</Link>{" · "}<Link href="/patient-rights/">Patient rights</Link>{" · "}<Link href="/appointments-cancellations/">Appointments and cancellations</Link>{" · "}<Link href="/accessibility/">Accessibility</Link>
          </p>
        </article>
      </div>
    </section>
    </>
  );
}

// The trail Breadcrumbs renders; pageJsonLd mirrors it as BreadcrumbList.
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Patient rights" }];
