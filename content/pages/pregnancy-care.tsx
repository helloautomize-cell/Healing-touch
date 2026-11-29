// Generated from resources/preview/pregnancy-care.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
/* eslint-disable @next/next/no-img-element */
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { bookUrl } from "@/lib/whatsapp";
import { SITE } from "@/lib/site-config";
import Image from "next/image";
import { Spot } from "@/components/illustrations";
import Link from "next/link";
import RelatedGuides from "@/components/site/RelatedGuides";
import { DOCTORS_FACTS, experienceLines } from "@/lib/site-config";

export default function PregnancyCareBody(): JSX.Element {
  return (
    <>
<section className="p-hero">
<span className="blob" style={{ "width": "340px", "height": "340px", "background": "#E9A0A6", "right": "4%", "top": "20px", "opacity": ".3" }} />{" "}<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Women's unit · Pregnancy and birth</span>{" "}<h1 style={{ "marginTop": "14px" }}>{"Pregnancy care and "}<em>delivery</em>.</h1>{" "}<p className="lede">
Dr. Nivedita Singh looks after you from your first visit to the weeks after birth. Check-ups, scans and tests are planned for each stage, the labour room is next to the operation theatre, and a newborn warmer is ready in the labour room. In Punjabi, pregnancy care is called garbhvati dekhbhal.
          </p>{" "}<div className="hero-ctas">
<a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">
{"Book with Dr. Nivedita Singh "}<span className="end">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </a><a className="btn" href={"tel:"+SITE.phones[0].tel}>
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>Call
            </a>
          </div>
        </div>{" "}<div className="hero-pic">
<Image src="/images/services/bp-check-pregnancy.jpg" alt="A doctor checks the blood pressure of a pregnant woman" fill sizes="(min-width: 900px) 520px, 100vw" priority style={{ objectPosition: "60% 50%" }} /><div className="hero-chip"><Spot k="preg" cls="spot" /><span><small>Inside</small>First visit to after birth</span></div>
        </div>
      </div>
    </section>{" "}<section className="sec-tight" style={{ "paddingTop": "0" }}>
<div className="wrap doc-grid">
<nav className="toc" aria-label="On this page">
<b>On this page</b><a href="#first">Your first visit</a><a href="#stages">Visit by visit</a><a href="#tests">Tests and scans</a><a href="#living">Eating and staying active</a><a href="#birth">Birth</a><a href="#painless">Painless delivery</a><a href="#bag">Your hospital bag</a><a href="#after">After birth</a><a href="#urgent">When it is urgent</a><a href="#faq">Questions</a><a href="#doctor">Your doctor</a>
        </nav>{" "}<article className="prose">
<p className="answer">
<b>Quick answer:</b>{" Book your first visit as soon as your pregnancy test is positive. Regular check-ups, scans and tests are planned for each stage and help find problems early. You will have one doctor who knows your history through to the birth."}
          </p>{" "}<h2 id="first" className="reveal">Your first visit</h2>{" "}<p>
The first visit is longer than the rest. Dr. Nivedita Singh asks about your health, earlier pregnancies and your family, checks your blood pressure and weight, and plans your tests. It is a good time to bring every question you have.
          </p>{" "}<figure className="photo-c wipe">
<img src="/images/services/antenatal-seated.jpg" alt="A pregnant woman seated in the clinic, hands on her belly, her antenatal card on the desk" loading="lazy" style={{ "objectPosition": "50% 50%" }} width={1536} height={1024} /><figcaption>Your first visit is the longest, with time for questions.</figcaption>
          </figure>{" "}<div className="chk-grid" data-cascade="110">
<div className="chk">
<b>Bring with you</b><ul>
<li>The date your last period started</li><li>Reports and scans from earlier pregnancies</li><li>A list of medicines you take, including supplements</li><li>A photo ID, and your partner or a family member if you like</li>
              </ul>
            </div><div className="chk">
<b>You will leave with</b><ul>
<li>A plan of visits for the coming weeks</li><li>The tests to do, and where</li><li>Folic acid and diet advice</li><li>A number to call if something worries you</li>
              </ul>
            </div>
          </div>{" "}<h2 id="stages" className="reveal">Visit by visit</h2>{" "}<ol className="timeline-v" data-cascade="140">
<li><b>Weeks 1 to 12</b>Your first visit, blood tests and a dating scan. Folic acid, diet and what to avoid.</li>{" "}<li><b>Weeks 13 to 27</b>Regular check-ups of blood pressure, weight and the baby's growth, with the scans your doctor advises.</li>{" "}<li><b>Weeks 28 to 40</b>More frequent visits. The birth plan, the signs of labour and when to come in.</li>
          </ol>{" "}<p className="muted" style={{ "fontSize": "16px" }}>Sex determination is not done at this centre. It is punishable under the PC&PNDT Act, 1994.</p>{" "}<h2 id="tests" className="reveal">Tests and scans</h2>{" "}<p>These are the tests most pregnancies need. Dr. Nivedita Singh decides which ones you need, and when, after examining you.</p>{" "}<div className="mini-facts" data-cascade="100">
<div>
<small>At most visits</small><b>Blood pressure, weight, urine</b><p>Simple checks that pick up high blood pressure, sugar and infection early.</p>
            </div><div>
<small>Blood tests</small><b>Early, then as advised</b><p>
{"Usually blood group, haemoglobin, sugar, "}<Link href="/services/thyroid-breast-surgery/">thyroid</Link>{" and screening for some infections."}
              </p>
            </div><div>
<small>Scans</small><b>At set stages</b><p>Usually a dating scan in the first weeks, a detailed scan around 18 to 20 weeks, and growth scans if needed.</p>
            </div>
          </div>{" "}<figure className="photo-c wipe">
<img src="/images/services/ultrasound-pregnancy.jpg" alt="An ultrasound probe on a pregnant belly with the scan on a screen behind" loading="lazy" style={{ "objectPosition": "50% 50%" }} width={1600} height={900} /><figcaption>Scans are done at the stages your doctor advises.</figcaption>
          </figure>{" "}<h2 id="living" className="reveal">Eating and staying active</h2>{" "}<div className="chk-grid" data-cascade="110">
<div className="chk">
<b>Good to do</b><ul>
<li>Eat regular meals with dal, vegetables, fruit, milk or curd, and enough water</li><li>Take folic acid, iron and calcium as prescribed</li><li>Walk most days, unless you are told to rest</li><li>Sleep on your side in the later months</li>
              </ul>
            </div><div className="chk avoid">
<b>Best avoided</b><ul>
<li>Smoking, alcohol and tobacco in any form</li><li>Medicines or home remedies the doctor has not advised</li><li>Raw or undercooked eggs and meat</li><li>Lifting heavy weights</li>
              </ul>
            </div>
          </div>{" "}<h2 id="birth" className="reveal">Birth</h2>{" "}<p>
A normal delivery is planned whenever it is safe for you and your baby. When a caesarean section is needed, Dr. Nivedita Singh explains why before you agree. The labour room sits next to the operation theatre, so a caesarean can start without a transfer.
          </p>{" "}<p>There are three ways your baby may be born here. You talk them through with the doctor well before your due date.</p>{" "}<div className="opts-list" data-cascade="110">
<div className="opt-row">
<div className="opt-h"><small>Way 1</small><b>Normal birth</b></div><dl>
<div><dt>Who it suits</dt><dd>Most healthy pregnancies, when labour starts and progresses well.</dd></div><div><dt>What it involves</dt><dd>Labour in the labour room, with the doctor and nurses beside you.</dd></div><div><dt>Recovery</dt><dd>Usually the quickest. You are up and about soon after the birth.</dd></div>
              </dl>
            </div><div className="opt-row">
<div className="opt-h"><small>Way 2</small><b>Normal birth with an epidural</b></div><dl>
<div><dt>Who it suits</dt><dd>Anyone who wants pain relief in labour, when it is safe.</dd></div><div><dt>What it involves</dt><dd>An anaesthetist places a thin tube in the lower back to numb labour pain.</dd></div><div><dt>Recovery</dt><dd>Much like a normal birth. The numbness wears off within hours.</dd></div>
              </dl>
            </div><div className="opt-row">
<div className="opt-h"><small>Way 3</small><b>Caesarean section</b></div><dl>
<div><dt>Who it suits</dt><dd>When labour is not safe for you or your baby, or does not progress.</dd></div><div><dt>What it involves</dt><dd>An operation in the theatre next to the labour room, usually with a spinal injection so you stay awake.</dd></div><div><dt>Recovery</dt><dd>A longer stay and recovery. The doctor explains it before you agree.</dd></div>
              </dl>
            </div>
          </div>{" "}<figure className="photo-r wipe" style={{ "margin": "28px 0" }}>
<img src="/images/clinic/newborn-warmer.jpg" alt="A newborn warmer in the labour room" loading="lazy" style={{ "objectPosition": "50% 40%" }} width={853} height={1280} />
          </figure>{" "}<h2 id="painless" className="reveal">Painless delivery</h2>{" "}<p>
An epidural is a small tube placed in the lower back by an anaesthetist. It numbs labour pain while you stay awake. It is not right for everyone, and the doctor will check whether it is safe for you.
          </p>{" "}<h2 id="bag" className="reveal">Your hospital bag</h2>{" "}<p>Pack it by about 36 weeks, so it is ready if labour starts early.</p>{" "}<div className="chk-grid three" data-cascade="110">
<div className="chk">
<b>Papers</b><ul><li>Your pregnancy file and all reports</li><li>Photo ID and insurance card</li><li>A list of your medicines</li></ul>
            </div><div className="chk">
<b>For you</b><ul><li>Loose clothes that open at the front</li><li>Sanitary pads and undergarments</li><li>Slippers, toiletries, a shawl</li></ul>
            </div><div className="chk">
<b>For your baby</b><ul><li>Soft cotton clothes and caps</li><li>Clean cloth nappies or diapers</li><li>A soft blanket or wrap</li></ul>
            </div>
          </div>{" "}<figure className="photo-c wipe">
<img src="/images/services/hospital-bag.jpg" alt="A hospital bag laid out with baby clothes, a cap, wraps, slippers, toiletries and a file" loading="lazy" style={{ "objectPosition": "50% 50%" }} width={1536} height={1024} /><figcaption>Pack your bag by about 36 weeks.</figcaption>
          </figure>{" "}<h2 id="after" className="reveal">After birth</h2>{" "}<p>
You and your baby are checked before you go home. You will get a date for your check-up, advice on feeding and stitches, and a number to call if something worries you.
          </p>{" "}<ol className="recover" data-cascade="120">
<li>
<small>First hours</small><b>Skin to skin and first feed</b><p>Your baby is checked, kept warm on the newborn warmer or on your chest, and helped to the breast.</p>
            </li><li>
<small>Before you go home</small><b>Checks and first vaccines</b><p>Your baby is examined, and the first vaccines are given as per the national schedule.</p>
            </li><li>
<small>The first weeks</small><b>Feeding, stitches, rest</b><p>Feed often, keep stitches clean and dry, and rest when your baby sleeps. Call us with any worry.</p>
            </li><li><small>About six weeks</small><b>Your own check-up</b><p>A check of your recovery, your stitches, your mood and family planning.</p></li>
          </ol>{" "}<p>
Many mothers feel tearful in the first days. If low mood lasts more than two weeks, or you have thoughts of harming yourself or your baby, tell the doctor straight away.
          </p>{" "}<figure className="photo-c wipe">
<img src="/images/services/newborn-hand.jpg" alt="A newborn's hand holding an adult's finger" loading="lazy" style={{ "objectPosition": "50% 45%" }} width={1536} height={1024} /><figcaption>The first days at home.</figcaption>
          </figure>{" "}<div className="urgent" id="urgent">
<h3>
<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
<path d="M12 3l10 18H2z" /><path d="M12 10v5M12 18v.5" />
              </svg>When to come in straight away
            </h3>{" "}<ul>
<li>Bleeding from the vagina</li>{" "}<li>Water leaking or a gush of fluid</li>{" "}<li>Your baby moving less than usual</li>{" "}<li>Severe headache, blurred vision or swelling of the face and hands</li>{" "}<li>Strong pain in the belly, or fits</li>
            </ul>{" "}<p style={{ "margin": "0" }}>{"In an emergency, call "}<b>108</b>{" or "}<b>112</b>, or come to the hospital.</p>
          </div>{" "}<h2 id="faq" className="reveal">Questions</h2>{" "}<div className="faq-list">
<details name="faq" open>
<summary>When should I book my first visit?</summary><p>
As soon as your pregnancy test is positive, or if you are planning a pregnancy. Early visits help confirm the dates and start folic acid, and they are the time to talk about any earlier pregnancies or health problems.
              </p>
            </details>{" "}<details name="faq">
<summary>Can I have a normal delivery after a caesarean?</summary><p>
Sometimes. It depends on the reason for the first caesarean, the type of cut on the womb and how this pregnancy goes. Dr. Nivedita Singh will talk through the options and the risks with you well before your due date.
              </p>
            </details>{" "}<details name="faq">
<summary>Is a high-risk pregnancy looked after here?</summary><p>
Yes. High blood pressure, diabetes, twins and problems in an earlier pregnancy need closer care. You will have more frequent visits and a clear plan for the birth.
              </p>
            </details>{" "}<details name="faq">
<summary>Can my family stay with me?</summary><p>{" One family member can usually stay with you. Please ask at reception about the rules for the labour room."}</p>
            </details>{" "}<details name="faq">
<summary>Can I keep exercising while pregnant?</summary><p>
In most healthy pregnancies, yes. Walking, gentle yoga for pregnancy and light housework are good for you. Avoid anything with a risk of falls or blows to the belly. If you have bleeding, low-lying placenta or a history of early birth, ask the doctor first.
              </p>
            </details>{" "}<details name="faq">
<summary>Is it safe to travel?</summary><p>
Short trips are usually fine, and the middle months are the most comfortable time. Carry your pregnancy file, take breaks to walk, and drink water. Ask the doctor before long journeys, especially in the last weeks, or if your pregnancy is high-risk.
              </p>
            </details>{" "}<details name="faq">
<summary>When is the epidural given?</summary><p>
Usually once labour is well established and the pains are regular. The anaesthetist checks that it is safe for you first. It is not right for everyone, for example with some bleeding disorders or back problems, and the doctor will tell you if that applies to you.
              </p>
            </details>{" "}<details name="faq">
<summary>What does the consultation cost?</summary><p>The consultation fee is shared at the time of booking. Call or WhatsApp and we will tell you before you confirm a time.</p>
            </details>{" "}<details name="faq">
<summary>How much does delivery cost?</summary><p>The cost depends on the type of delivery. A written estimate is given before admission.</p>
            </details>
          </div>{" "}<h2 id="doctor" className="reveal">Your doctor</h2>{" "}<div className="your-dr reveal" style={{ "--dc": "#8E2077" }}>
<div className="your-dr-img">
<img src="/images/doctors/dr-nivedita-singh.jpg" alt="Dr. Nivedita Singh" loading="lazy" width={1122} height={1402} />
            </div><div>
<span className="eyebrow">Women's unit</span><h3>Dr. Nivedita Singh</h3><p>{DOCTORS_FACTS[1].role.replace(/\.$/, ", director of Healing Touch Hospital.")}</p><ul>
<li><span>Experience</span>{experienceLines(DOCTORS_FACTS[1]).join(" · ")}</li><li><span>Qualification</span>MBBS, GMC Chandigarh, 1996 · MD (Obstetrics and Gynaecology), PGIMS Rohtak, 2001</li><li><span>At Healing Touch</span>{"Since " + SITE.founded.year}</li><li><span>Registration</span>Punjab Medical Council No. 29621</li>
              </ul><Link className="link" href="/doctors/dr-nivedita-singh/">Full profile</Link>
            </div>
          </div>{" "}<div className="reviewer">
<img src="/images/doctors/dr-nivedita-singh.jpg" alt="" loading="lazy" width={1122} height={1402} /><div><b>{DOCTORS_FACTS[1].reviewLine}</b><small>Published November 2026 · Last updated November 2026 · Last reviewed November 2026</small></div>
          </div>{" "}<h2 id="refs" className="reveal">References</h2>{" "}<ul className="refs reveal"><li>WHO recommendations on antenatal care for a positive pregnancy experience (2016)</li></ul>{" "}<p className="muted reveal" style={{ "fontSize": "14px" }}>
{"Content is reviewed against our "}<Link href="/editorial-policy/">editorial and medical review policy</Link>.
          </p>
        </article>{" "}<aside className="aside-card reveal">
<span className="eyebrow">Women's unit</span>{" "}<h3>{"Talk to Dr. Nivedita "}<em>Singh</em>.</h3>{" "}<p>Bring any earlier scans and reports. We will confirm a time on WhatsApp.</p>{" "}<a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">Book on WhatsApp</a>{" "}<a className="btn" href={"tel:"+SITE.phones[0].tel}>Call the hospital</a>{" "}<div className="status"><span className="dot" /><strong>Open now</strong><span>Open 24 hours</span></div>
        </aside>
      </div>
    </section>{" "}<RelatedGuides url="/services/pregnancy-care/" />{" "}<section className="band sheet">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Related</span><h2>{"Also in the "}<em>women's unit</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="cards" data-cascade="100">
<Link className="card tilt" href="/services/high-risk-pregnancy/">
<Spot k="baby" cls="spot" /><h3>High-risk pregnancy</h3><p>Closer care when a pregnancy needs it.</p><span className="more">
{"See services "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>{" "}<Link className="card tilt" href="/services/fibroids-cysts-gynae-surgery/">
<Spot k="gyn" cls="spot" /><h3>Fibroids and cysts</h3><p>When surgery is needed, and which kind.</p><span className="more">
{"See services "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>{" "}<Link className="card tilt" href="/guides/is-painless-delivery-safe/">
<Spot k="heart" cls="spot" /><h3>Guide: is painless delivery safe?</h3><p>How an epidural works, and who can have one.</p><span className="more">
{"Patient guides "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
    </>
  );
}

// The trail Breadcrumbs renders; pageJsonLd mirrors it as BreadcrumbList.
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: "Pregnancy and delivery" }];
