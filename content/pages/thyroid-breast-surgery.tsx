// Generated from resources/preview/thyroid-breast-surgery.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
/* eslint-disable @next/next/no-img-element */
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { bookUrl } from "@/lib/whatsapp";
import { SITE } from "@/lib/site-config";
import Image from "next/image";
import { Spot } from "@/components/illustrations";
import { CardIll } from "@/components/illustrations";
import { DOCTORS_FACTS } from "@/lib/site-config";
import Link from "next/link";
import RelatedGuides from "@/components/site/RelatedGuides";

export default function ThyroidBreastSurgeryBody(): JSX.Element {
  return (
    <>
<section className="p-hero">
<span className="blob" style={{ "width": "340px", "height": "340px", "background": "#B57CC0", "right": "4%", "top": "20px", "opacity": ".22" }} />{" "}<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Gut unit · General surgery</span>{" "}<h1 style={{ "marginTop": "14px" }}>{"Thyroid and breast "}<em>surgery</em>.</h1>{" "}<p className="lede">
A lump in the neck or the breast is worrying, but most are not cancer. Dr. Kanwaljeet Singh checks each lump with a scan and, when needed, a needle test, and explains whether it can be watched or needs surgery.
          </p>{" "}<div className="hero-ctas">
<a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">
{"Book with Dr. Kanwaljeet Singh "}<span className="end">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </a><a className="btn" href={"tel:"+SITE.phones[0].tel}>
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>Call
            </a>
          </div>
        </div>{" "}<div className="hero-pic">
<Image src="/images/services/neck-mirror.jpg" alt="A woman gently touching the front of her neck while looking in a mirror" fill sizes="(min-width: 900px) 520px, 100vw" priority style={{ objectPosition: "28% 50%" }} /><div className="hero-chip"><Spot k="thyroid" cls="spot" /><span><small>Inside</small>Most lumps are not cancer</span></div>
        </div>
      </div>
    </section>{" "}<section className="sec-tight" style={{ "paddingTop": "0" }}>
<div className="wrap doc-grid">
<nav className="toc" aria-label="On this page">
<b>On this page</b><a href="#what">What are they?</a><a href="#who">Who should get checked</a><a href="#tests">How it is checked</a><a href="#options">Your options</a><a href="#prepare">How to prepare</a><a href="#recovery">After surgery</a><a href="#urgent">When it is urgent</a><a href="#faq">Questions</a><a href="#doctor">Your surgeon</a>
        </nav>{" "}<article className="prose">
<p className="answer">
<b>Quick answer:</b>{" Most thyroid swellings and breast lumps are not cancer. Each still needs a check, usually an examination, a scan and sometimes a needle test. Surgery is advised only when the lump is cancer, may be cancer, or causes trouble. Many lumps can simply be watched."}
          </p>{" "}<h2 id="what" className="reveal">What are thyroid and breast lumps?</h2>{" "}<p>
The thyroid is a butterfly-shaped gland in the front of the neck that makes hormones. A swelling of the gland is called a goitre, and a single lump is called a nodule. In the breast, lumps are common at every age, and most are cysts or harmless growths.
          </p>{" "}<figure className="ill-fig reveal">
<CardIll k="thyroid" /><figcaption>The thyroid gland in the front of the neck. Simplified drawing.</figcaption>
          </figure>{" "}<div className="mini-facts" data-cascade="100">
<div>
<small>Thyroid</small><b>Goitre and nodules</b><p>A swelling in the front of the neck that moves up when you swallow. Most are harmless.</p>
            </div><div><small>Breast</small><b>Cysts and fibroadenomas</b><p>Smooth lumps, common in younger women. Many need only a scan and a review.</p></div><div><small>Either</small><b>Needs a check soon</b><p>A lump that is hard, fixed, growing, or comes with skin, nipple or voice changes.</p></div>
          </div>{" "}<h2 id="who" className="reveal">Who should get checked</h2>{" "}<ul data-cascade="70">
<li>A new lump or swelling in the front of the neck.</li><li>A neck swelling that makes it hard to swallow or breathe, or changes your voice.</li><li>A new lump in the breast or armpit.</li><li>Skin dimpling, a pulled-in nipple, or discharge from the nipple, especially blood.</li><li>A family history of thyroid or breast cancer.</li>
          </ul>{" "}<h2 id="tests" className="reveal">How it is checked</h2>{" "}<ol className="timeline-v" data-cascade="140">
<li><b>Examination</b>The doctor examines the neck or breast, in a private room. A female staff member is present for breast examination.</li><li><b>Scan</b>An ultrasound of the neck or breast. For women over 40, a mammogram may be advised as well.</li><li><b>Blood tests</b>For thyroid lumps, tests of thyroid hormone levels.</li><li><b>Needle test</b>A thin needle takes a few cells from the lump to look at under the microscope. It takes a few minutes.</li>
          </ol>{" "}<figure className="photo-c wipe">
<img src="/images/services/thyroid-ultrasound.jpg" alt="A gloved hand holds an ultrasound probe beside a screen showing the thyroid" loading="lazy" style={{ "objectPosition": "50% 50%" }} width={1586} height={992} /><figcaption>An ultrasound is the first test for most lumps.</figcaption>
          </figure>{" "}<h2 id="options" className="reveal">Your options</h2>{" "}<div className="opts-list" data-cascade="110">
<div className="opt-row">
<div className="opt-h"><small>Option A</small><b>Watch and review</b></div><dl>
<div><dt>Who it suits</dt><dd>Small harmless thyroid nodules, breast cysts and fibroadenomas.</dd></div><div><dt>What it involves</dt><dd>A repeat scan after a set time, to check the lump has not changed.</dd></div><div><dt>Recovery</dt><dd>No operation. A review date is set.</dd></div>
              </dl>
            </div><div className="opt-row">
<div className="opt-h"><small>Option B</small><b>Thyroid surgery</b></div><dl>
<div><dt>Who it suits</dt><dd>Large goitres, nodules that may be cancer, and some overactive glands.</dd></div><div><dt>What it involves</dt><dd>Removing half or all of the thyroid through a cut in a skin crease of the neck.</dd></div><div><dt>Recovery</dt><dd>Usually a short stay. Thyroid tablets for life if all of the gland is removed.</dd></div>
              </dl>
            </div><div className="opt-row">
<div className="opt-h"><small>Option C</small><b>Breast surgery</b></div><dl>
<div><dt>Who it suits</dt><dd>Lumps that are cancer or may be cancer, and some large or painful benign lumps.</dd></div><div><dt>What it involves</dt><dd>Removing the lump alone, or a larger operation if needed, with a plan made with the cancer team.</dd></div><div><dt>Recovery</dt><dd>Depends on the operation, explained beforehand.</dd></div>
              </dl>
            </div>
          </div>{" "}<h2 id="prepare" className="reveal">How to prepare</h2>{" "}<div className="chk-grid" data-cascade="110">
<div className="chk">
<b>Bring with you</b><ul>
<li>Every scan, mammogram and needle test report</li><li>Thyroid blood test results</li><li>A list of your medicines</li><li>Details of any family history of cancer</li>
              </ul>
            </div><div className="chk">
<b>Good to know</b><ul>
<li>Wear a top that is easy to remove</li><li>A family member can come with you</li><li>Write down when you first felt the lump</li><li>Note any change in your voice or swallowing</li>
              </ul>
            </div>
          </div>{" "}<h2 id="recovery" className="reveal">After surgery</h2>{" "}<ol className="recover" data-cascade="120">
<li>
<small>The first day</small><b>Up and eating</b><p>You eat and walk the same day or the next. A sore throat for a few days after thyroid surgery is common.</p>
            </li><li>
<small>Calcium and voice</small><b>Watched closely</b><p>After thyroid surgery, calcium levels and your voice are checked before you go home.</p>
            </li><li><small>Your check-up</small><b>The report</b><p>The report on the removed tissue is explained, and the next steps agreed.</p></li><li><small>Longer term</small><b>Follow-up</b><p>Thyroid tablets and blood tests, or breast checks, as your plan needs.</p></li>
          </ol>{" "}<div className="urgent" id="urgent">
<h3>
<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
<path d="M12 3l10 18H2z" /><path d="M12 10v5M12 18v.5" />
              </svg>When to see a doctor urgently
            </h3>{" "}<ul>
<li>A neck swelling that is quickly growing, or makes breathing hard</li><li>After thyroid surgery: tingling around the lips or in the fingers, or cramps</li><li>After surgery: swelling of the neck or wound, fever, or pus</li>
            </ul>{" "}<p style={{ "margin": "0" }}>{"In an emergency, call "}<b>108</b>{" or "}<b>112</b>, or come to the hospital.</p>
          </div>{" "}<h2 id="faq" className="reveal">Questions</h2>{" "}<div className="faq-list">
<details name="faq" open>
<summary>Is a thyroid lump usually cancer?</summary><p>No. Most thyroid nodules are harmless. A scan and, if needed, a needle test show which ones need surgery.</p>
            </details><details name="faq">
<summary>Will I need tablets after thyroid surgery?</summary><p>
If all of the thyroid is removed, yes, one small tablet every day for life, with blood tests to set the dose. If half is removed, many people do not need tablets.
              </p>
            </details><details name="faq">
<summary>Can thyroid surgery affect my voice?</summary><p>
The nerves to the voice box lie close to the thyroid and are protected during surgery. A hoarse voice for a short time is not unusual. Lasting change is uncommon, and the doctor explains the risk before you agree.
              </p>
            </details><details name="faq">
<summary>Is a painful breast lump less likely to be cancer?</summary><p>Painful lumps are more often cysts or changes linked to periods, but pain alone does not rule anything out. Every new lump should be checked.</p>
            </details><details name="faq">
<summary>Does a needle test spread cancer?</summary><p>No. A needle test is a safe, standard way to find out what a lump is, and it helps plan the right treatment.</p>
            </details><details name="faq">
<summary>Should I check my breasts myself?</summary><p>
Getting to know how your breasts usually look and feel helps you notice a change early. If you notice a change, book a check. It does not replace a scan or mammogram when one is advised.
              </p>
            </details>{" "}<details name="faq">
<summary>What does the consultation cost?</summary><p>The consultation fee is shared at the time of booking. Call or WhatsApp and we will tell you before you confirm a time.</p>
            </details>{" "}<details name="faq">
<summary>How much does the surgery cost?</summary><p>The cost depends on the operation. A written estimate is given before admission, after the doctor examines you.</p>
            </details>
          </div>{" "}<h2 id="doctor" className="reveal">Your surgeon</h2>{" "}<div className="your-dr reveal" style={{ "--dc": "#0A7CC2" }}>
<div className="your-dr-img">
<img src="/images/doctors/dr-kanwal-jeet-singh.jpg" alt="Dr. Kanwaljeet Singh" loading="lazy" width={1312} height={1199} />
            </div><div>
<span className="eyebrow">Gut unit</span><h3>Dr. Kanwaljeet Singh</h3><p>{DOCTORS_FACTS[0].role}</p><ul>
<li><span>Training</span>{DOCTORS_FACTS[0].training}</li><li><span>At Healing Touch</span>{"Since " + SITE.founded.year}</li><li><span>Registration</span>Punjab Medical Council No. 27683</li>
              </ul><Link className="link" href="/doctors/dr-kanwal-jeet-singh/">Full profile</Link>
            </div>
          </div>{" "}<div className="reviewer">
<img src="/images/doctors/dr-kanwal-jeet-singh.jpg" alt="" loading="lazy" width={1312} height={1199} /><div><b>{DOCTORS_FACTS[0].reviewLine}</b><small>Published November 2026 · Last updated November 2026 · Last reviewed November 2026</small></div>
          </div>{" "}<h2 id="refs" className="reveal">References</h2>{" "}<ul className="refs reveal">
<li>American Thyroid Association management guidelines for adult patients with thyroid nodules and differentiated thyroid cancer (2015)</li>
          </ul>{" "}<p className="muted reveal" style={{ "fontSize": "14px" }}>
{"Content is reviewed against our "}<Link href="/editorial-policy/">editorial and medical review policy</Link>.
          </p>
        </article>{" "}<aside className="aside-card reveal">
<span className="eyebrow">Gut unit</span>{" "}<h3>{"Talk to Dr. Kanwaljeet "}<em>Singh</em>.</h3>{" "}<p>Bring every scan and needle test report. We will confirm a time on WhatsApp.</p>{" "}<a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">Book on WhatsApp</a>{" "}<a className="btn" href={"tel:"+SITE.phones[0].tel}>Call the hospital</a>{" "}<div className="status"><span className="dot" /><strong>Open now</strong><span>Open 24 hours</span></div>
        </aside>
      </div>
    </section>{" "}<RelatedGuides url="/services/thyroid-breast-surgery/" />{" "}<section className="band sheet">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Related</span><h2>{"Also in the "}<em>gut unit</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="cards" data-cascade="100">
<Link className="card tilt" href="/services/gi-cancer-surgery/">
<Spot k="complex" cls="spot" /><h3>GI cancer surgery</h3><p>Complex and second-opinion care.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/hernia-repair/">
<Spot k="hernia" cls="spot" /><h3>Hernia repair</h3><p>Groin, navel and scar hernias.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/doctors/dr-kanwal-jeet-singh/">
<Spot k="gall" cls="spot" /><h3>Dr. Kanwaljeet Singh</h3><p>MS Gold Medalist (General Surgery), 3 Yr. Fellowship Gastrointestinal & Laparoscopic Surgery, SGPGIMS Lucknow, Senior Consultant Gastrointestinal, Laparoscopic, General & Abdominal Cancer Surgeon.</p><span className="more">
{"Meet the doctor "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
    </>
  );
}

// The trail Breadcrumbs renders; pageJsonLd mirrors it as BreadcrumbList.
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: "Thyroid and breast" }];
