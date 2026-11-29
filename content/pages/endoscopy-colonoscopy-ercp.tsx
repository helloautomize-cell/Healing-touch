// Generated from resources/preview/endoscopy-colonoscopy-ercp.html by scripts/convert-pages.mjs.
// The preview is the source for components and order; do not hand-edit.
/* eslint-disable @next/next/no-img-element */
import type { JSX } from "react";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import { bookUrl } from "@/lib/whatsapp";
import { SITE } from "@/lib/site-config";
import Image from "next/image";
import { Spot } from "@/components/illustrations";
import { CardIll } from "@/components/illustrations";
import Link from "next/link";
import RelatedGuides from "@/components/site/RelatedGuides";
import { DOCTORS_FACTS, experienceLines } from "@/lib/site-config";

export default function EndoscopyColonoscopyErcpBody(): JSX.Element {
  return (
    <>
<section className="p-hero">
<span className="blob" style={{ "width": "340px", "height": "340px", "background": "#0A7CC2", "right": "4%", "top": "20px", "opacity": ".22" }} />{" "}<div className="wrap">
<div>
<Breadcrumbs items={CRUMBS} />{" "}<span className="eyebrow">Gut unit · Done in-house</span>{" "}<h1 style={{ "marginTop": "14px" }}>{"Endoscopy, colonoscopy and "}<em>ERCP</em>.</h1>{" "}<p className="lede">
An endoscopy is a look inside the gut with a thin, flexible camera. At Healing Touch, upper GI endoscopy, colonoscopy and ERCP are done in-house, and many problems are treated in the same sitting.
          </p>{" "}<div className="hero-ctas">
<a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">
{"Book with Dr. Kanwal Jeet Singh "}<span className="end">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
            </a><a className="btn" href={"tel:"+SITE.phones[0].tel}>
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>Call
            </a>
          </div>
        </div>{" "}<div className="hero-pic">
<Image src="/images/clinic/endoscopy-tower.jpg" alt="Endoscopy equipment at Healing Touch Hospital" fill sizes="(min-width: 900px) 520px, 100vw" priority style={{ objectPosition: "50% 30%" }} /><div className="hero-chip"><Spot k="scope" cls="spot" /><span><small>Inside</small>Done in-house</span></div>
        </div>
      </div>
    </section>{" "}<section className="sec-tight" style={{ "paddingTop": "0" }}>
<div className="wrap doc-grid">
<nav className="toc" aria-label="On this page">
<b>On this page</b><a href="#what">What is it?</a><a href="#who">Who might need one</a><a href="#options">The three tests</a><a href="#treat">Treated in the same sitting</a><a href="#prepare">How to prepare</a><a href="#after">After the test</a><a href="#urgent">When to call</a><a href="#faq">Questions</a><a href="#doctor">Your surgeon</a>
        </nav>{" "}<article className="prose">
<p className="answer">
<b>Quick answer:</b>{" An endoscopy usually takes 10 to 30 minutes. You fast for some hours before it, and after most tests you go home the same day. A throat spray or a sedative keeps you comfortable. At Healing Touch, the test and many treatments are done in the same sitting."}
          </p>{" "}<h2 id="what" className="reveal">What is an endoscopy?</h2>{" "}<p>
An endoscope is a thin, flexible tube with a light and a camera at its tip. The doctor watches the picture on a screen, and small tools can be passed down the tube to take samples or treat a problem.
          </p>{" "}<figure className="ill-fig reveal">
<CardIll k="scope" /><figcaption>An endoscope passed through the mouth into the stomach. Simplified drawing.</figcaption>
          </figure>{" "}<div className="mini-facts" data-cascade="100">
<div>
<small>Through the mouth</small><b>Upper GI endoscopy</b><p>{"Looks at the "}<Link href="/services/gi-cancer-surgery/">food pipe</Link>, the stomach and the first part of the small intestine.</p>
            </div><div>
<small>Through the back passage</small><b>Colonoscopy</b><p>Looks at the whole large bowel, from the anus to where it meets the small intestine.</p>
            </div><div>
<small>To the bile duct</small><b>ERCP</b><p>An endoscope and X-rays reach the bile and pancreas ducts to clear stones or open a blockage.</p>
            </div>
          </div>{" "}<h2 id="who" className="reveal">Who might need one</h2>{" "}<ul data-cascade="70">
<li>Acidity or burning that does not settle with medicines.</li><li>Trouble swallowing, or food sticking.</li><li>Vomiting blood, or black stools.</li><li>Anaemia or weight loss without a clear cause.</li><li>Blood in the stool, or a change in bowel habit for weeks.</li><li>Jaundice from a stone or blockage in the bile duct.</li>
          </ul>{" "}<h2 id="options" className="reveal">The three tests</h2>{" "}<div className="opts-list" data-cascade="110">
<div className="opt-row">
<div className="opt-h"><small>Test 1</small><b>Upper GI endoscopy</b></div><dl>
<div><dt>Who it is for</dt><dd>Acidity, swallowing trouble, bleeding, anaemia.</dd></div><div><dt>What happens</dt><dd>The tube goes through the mouth. A throat spray or a sedative injection keeps you comfortable.</dd></div><div><dt>Afterwards</dt><dd>Rest until you are fully awake. Eat once the throat numbness wears off.</dd></div>
              </dl>
            </div><div className="opt-row">
<div className="opt-h"><small>Test 2</small><b>Colonoscopy</b></div><dl>
<div><dt>Who it is for</dt><dd>Bleeding, bowel changes, polyps, family history of bowel cancer.</dd></div><div><dt>What happens</dt><dd>After a bowel clean-out at home, the tube goes in through the back passage while you lie on your side.</dd></div><div><dt>Afterwards</dt><dd>Some wind and bloating for a few hours. Eat normally the same day.</dd></div>
              </dl>
            </div><div className="opt-row">
<div className="opt-h"><small>Test 3</small><b>ERCP</b></div><dl>
<div>
<dt>Who it is for</dt><dd><Link href="/services/gallbladder-stones/">Bile duct stones</Link>, jaundice, some blockages of the bile or pancreas ducts.</dd>
                </div><div><dt>What happens</dt><dd>Under sedation, the tube reaches the duct opening. Stones are removed, or a small tube (stent) is placed.</dd></div><div><dt>Afterwards</dt><dd>You are watched for some hours, sometimes overnight.</dd></div>
              </dl>
            </div>
          </div>{" "}<h2 id="treat" className="reveal">What can be done in the same sitting</h2>{" "}<div className="mini-facts" data-cascade="100">
<div><small>Samples</small><b>Biopsy</b><p>Tiny pieces of tissue are taken painlessly and sent for testing.</p></div><div>
<small>Bleeding</small><b>Stop it at the source</b><p>Bleeding ulcers and swollen veins (varices) can be treated with clips, injections or bands.</p>
            </div><div><small>Polyps</small><b>Removed</b><p>Polyps found during a colonoscopy can often be removed at once.</p></div>
          </div>{" "}<p>
Narrowings can be stretched, stents placed and bile duct stones cleared. If something cannot be done safely in the same sitting, the doctor explains the next step.
          </p>{" "}<figure className="photo-c wipe">
<img src="/images/services/endoscope-trolley.jpg" alt="A flexible endoscope ready on a clean trolley, the screen behind" loading="lazy" style={{ "objectPosition": "50% 50%" }} width={1536} height={1024} /><figcaption>A thin, flexible tube with a camera at its tip.</figcaption>
          </figure>{" "}<h2 id="prepare" className="reveal">How to prepare</h2>{" "}<div className="chk-grid three" data-cascade="110">
<div className="chk">
<b>Upper GI endoscopy</b><ul>
<li>Nothing to eat for the hours you are told</li><li>Sips of water may be allowed until a set time</li><li>Take your usual medicines only as advised</li>
              </ul>
            </div><div className="chk">
<b>Colonoscopy</b><ul>
<li>Light, low-fibre food the day before</li><li>The bowel clean-out drink, exactly as instructed</li><li>Clear fluids only until the test</li>
              </ul>
            </div><div className="chk">
<b>On the day</b><ul>
<li>Bring your reports and medicines list</li><li>Tell us about blood thinners and diabetes medicines</li><li>Bring someone to take you home after sedation</li>
              </ul>
            </div>
          </div>{" "}<figure className="photo-c wipe">
<img src="/images/services/endoscopy-patient.jpg" alt="A patient lying on the left side under a cream sheet, a nurse beside him" loading="lazy" style={{ "objectPosition": "50% 50%" }} width={1536} height={1024} /><figcaption>You lie on your side for the test.</figcaption>
          </figure>{" "}<h2 id="after" className="reveal">After the test</h2>{" "}<ol className="recover" data-cascade="120">
<li><small>The first hour</small><b>Rest and watch</b><p>You rest until the sedation wears off and the nurse checks you.</p></li><li><small>Your results</small><b>Explained the same day</b><p>The doctor tells you what was seen and shows you the pictures.</p></li><li><small>The rest of the day</small><b>Take it easy</b><p>After sedation, no driving, machines or big decisions until the next day.</p></li><li><small>Biopsy reports</small><b>A few days later</b><p>If samples were taken, the report is explained at your follow-up.</p></li>
          </ol>{" "}<div className="urgent" id="urgent">
<h3>
<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
<path d="M12 3l10 18H2z" /><path d="M12 10v5M12 18v.5" />
              </svg>When to call after an endoscopy
            </h3>{" "}<ul>
<li>Severe pain in the belly, chest or neck</li><li>Fever or shivering</li><li>Vomiting blood, or black stools</li><li>Trouble swallowing or breathing</li>
            </ul>{" "}<p style={{ "margin": "0" }}>{"In an emergency, call "}<b>108</b>{" or "}<b>112</b>, or come to the hospital.</p>
          </div>{" "}<h2 id="faq" className="reveal">Questions</h2>{" "}<div className="faq-list">
<details name="faq" open>
<summary>Does an endoscopy hurt?</summary><p>
Most people feel pressure and some gagging or bloating, not pain. A throat spray numbs the throat, and a sedative can help you relax. The test itself is short, and the team talks you through each step.
              </p>
            </details><details name="faq">
<summary>Will I be asleep?</summary><p>
With sedation you are drowsy and relaxed, and many people remember little of the test. You are not fully unconscious as in a general anaesthetic. Without sedation you are awake, and you can go home sooner.
              </p>
            </details><details name="faq">
<summary>When can I eat after the test?</summary><p>
After an upper GI endoscopy, once the numbness in your throat wears off, usually within an hour. Start with a drink, then a light meal. After a colonoscopy you can usually eat normally the same day.
              </p>
            </details><details name="faq">
<summary>Is it safe?</summary><p>
Endoscopy is a common and safe test. Small risks include a reaction to the sedative, bleeding after a biopsy or polyp removal, and, rarely, a tear. The risks are a little higher with ERCP, and the doctor explains them before you agree.
              </p>
            </details><details name="faq">
<summary>I have piles. Why do I need a colonoscopy?</summary><p>
{"Bleeding is often from "}<Link href="/services/piles-fissure-fistula/">piles</Link>, but polyps, inflammation and, less often, cancer can bleed too. A colonoscopy rules these out, especially after 40 or with weight loss or a change in bowel habit.
              </p>
            </details><details name="faq">
<summary>Can I drive home?</summary><p>
Not after sedation. Please bring someone to take you home, and avoid driving or using machines until the next day. Without sedation, you can usually leave on your own soon after the test.
              </p>
            </details>{" "}<details name="faq">
<summary>What does the consultation cost?</summary><p>The consultation fee is shared at the time of booking. Call or WhatsApp and we will tell you before you confirm a time.</p>
            </details>{" "}<details name="faq">
<summary>How much does the procedure cost?</summary><p>The cost depends on the test or procedure. A written estimate is given before it is done, after the doctor examines you.</p>
            </details>
          </div>{" "}<h2 id="doctor" className="reveal">Your surgeon</h2>{" "}<div className="your-dr reveal" style={{ "--dc": "#0A7CC2" }}>
<div className="your-dr-img">
<img src="/images/doctors/dr-kanwal-jeet-singh.jpg" alt="Dr. Kanwal Jeet Singh" loading="lazy" width={1312} height={1199} />
            </div><div>
<span className="eyebrow">Gut unit</span><h3>Dr. Kanwal Jeet Singh</h3><p>{DOCTORS_FACTS[0].role}</p><ul>
<li><span>Experience</span>{experienceLines(DOCTORS_FACTS[0]).join(" · ")}</li><li><span>Training</span>{DOCTORS_FACTS[0].training}</li><li><span>At Healing Touch</span>{"Since " + SITE.founded.year}</li><li><span>Registration</span>Punjab Medical Council No. 27683</li>
              </ul><Link className="link" href="/doctors/dr-kanwal-jeet-singh/">Full profile</Link>
            </div>
          </div>{" "}<div className="reviewer">
<img src="/images/doctors/dr-kanwal-jeet-singh.jpg" alt="" loading="lazy" width={1312} height={1199} /><div><b>{DOCTORS_FACTS[0].reviewLine}</b><small>Published November 2026 · Last updated November 2026 · Last reviewed November 2026</small></div>
          </div>{" "}<h2 id="refs" className="reveal">References</h2>{" "}<ul className="refs reveal"><li>ASGE guideline: the role of endoscopy in the evaluation and management of choledocholithiasis (2019)</li></ul>{" "}<p className="muted reveal" style={{ "fontSize": "14px" }}>
{"Content is reviewed against our "}<Link href="/editorial-policy/">editorial and medical review policy</Link>.
          </p>
        </article>{" "}<aside className="aside-card reveal">
<span className="eyebrow">Gut unit</span>{" "}<h3>{"Talk to Dr. Kanwal Jeet "}<em>Singh</em>.</h3>{" "}<p>Ask when you book how long to fast. We will confirm a time on WhatsApp.</p>{" "}<a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">Book on WhatsApp</a>{" "}<a className="btn" href={"tel:"+SITE.phones[0].tel}>Call the hospital</a>{" "}<div className="status"><span className="dot" /><strong>Open now</strong><span>Open 24 hours</span></div>
        </aside>
      </div>
    </section>{" "}<RelatedGuides url="/services/endoscopy-colonoscopy-ercp/" />{" "}<section className="band sheet">
<div className="wrap">
<div className="sec-head reveal rule-draw">
<span className="eyebrow">Related</span><h2>{"Also in the "}<em>gut unit</em>.</h2><span className="rule" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
        </div>{" "}<div className="cards" data-cascade="100">
<Link className="card tilt" href="/services/gallbladder-stones/">
<Spot k="gall" cls="spot" /><h3>Gallbladder and bile duct</h3><p>Gallstones, jaundice and ERCP.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/piles-fissure-fistula/">
<Spot k="piles" cls="spot" /><h3>Piles, fissure and fistula</h3><p>Bleeding or pain when passing stool.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link><Link className="card tilt" href="/services/gi-cancer-surgery/">
<Spot k="complex" cls="spot" /><h3>GI cancer and repeat surgery</h3><p>Planning surgery with you and your family.</p><span className="more">
{"Read the guide "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
    </>
  );
}

// The trail Breadcrumbs renders; pageJsonLd mirrors it as BreadcrumbList.
export const CRUMBS = [{ label: "Home", href: "/" }, { label: "Services", href: "/services/" }, { label: "Endoscopy and ERCP" }];
