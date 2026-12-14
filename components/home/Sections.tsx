import Link from "next/link";
import { SITE, mapsUrl } from "@/lib/site-config";
import { bookUrl } from "@/lib/whatsapp";
import { Arrow, Spectrum, Rule } from "@/components/ui/icons";
import { Confirm } from "@/components/ui/Confirm";
import { InstagramLink } from "@/components/ui/Instagram";
import StatusChip from "@/components/site/StatusChip";
import LazyMap from "@/components/site/LazyMap";

export function Why() {
  return (
    <section id="why">
      <div className="wrap">
        <div className="sec-head reveal rule-draw">
          <span className="eyebrow">Why patients come here</span>
        </div>
        <h2 className="sr">Why patients come here</h2>
        <p className="why-big scrub">
          Most people arrive with a <em>symptom</em>, a folder of reports and a worry. Before any test or operation,
          we sit with all three, and then <em>explain</em> what we think is going on.
        </p>
        <div className="why-cols reveal">
          <p>
            Treating a disease is different from treating a person. Your work, your family, your money and your fears
            all shape which plan is right, so they are part of the conversation from the first visit.
          </p>
          <p>
            When surgery helps, we say so and explain why. When it does not, we say that too. Every option, including
            waiting and watching, is laid out before you choose.
          </p>
        </div>
        <blockquote className="quote reveal">
          &quot;We start every day hoping we can help each patient who walks in. The treatment is ours to plan
          carefully. The decision is always yours.&quot;
          <cite>
            Dr. Kanwal Jeet Singh and Dr. Nivedita Singh
          </cite>
        </blockquote>
        <div className="chain" data-cascade="140">
          <a href="#story">
            <small>01 · You</small>
            <h3>Your symptoms and your reports</h3>
            <p>Bring everything you have. Old scans, prescriptions and discharge papers all help.</p>
          </a>
          <a href="#story">
            <small>02 · The question</small>
            <h3>What do you actually need?</h3>
            <p>Sometimes medicines. Sometimes a scope. Sometimes surgery. Sometimes only reassurance.</p>
          </a>
          <a href="#services">
            <small>03 · The answer</small>
            <h3>The right care, from the right doctor</h3>
            <p>The gut unit or the women's unit, with one doctor who stays with you.</p>
          </a>
        </div>
      </div>
    </section>
  );
}

const STEP_ICONS = [
  <svg key="1" viewBox="0 0 24 24"><path d="M4 5h16v11H8l-4 4z" /><path d="M8 10h8" /></svg>,
  <svg key="2" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z" /><path d="M15 3v4h4M9 12h6M9 16h6" /></svg>,
  <svg key="3" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>,
  <svg key="4" viewBox="0 0 24 24"><path d="M4 12l5 5L20 6" /></svg>,
];

export function Steps() {
  const steps = [
    ["Message us", <>Send a WhatsApp or call. We confirm a time, usually within a few hours.</>],
    ["Bring your papers", "Old reports, scans, prescriptions and a list of your medicines."],
    ["Meet your doctor", "An unhurried conversation and examination with the senior doctor."],
    ["Leave with a plan", "Your options in writing, and the next date if you need one."],
  ];
  return (
    <section className="band sheet">
      <div className="wrap">
        <div className="sec-head reveal rule-draw">
          <span className="eyebrow">Planning your visit</span>
          <h2>
            Four steps, <em>no surprises</em>.
          </h2>
          <Rule />
        </div>
        <div className="steps" data-cascade="160">
          {steps.map(([h, p], i) => (
            <div className="step tilt" key={h as string}>
              <span className="num">STEP 0{i + 1}</span>
              {STEP_ICONS[i]}
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Library() {
  const posts = [
    {
      href: "/guides/gallstones-when-does-surgery-help/",
      cov: (
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <path d="M20 40 C34 24 66 24 74 40 C74 58 56 70 40 70 C28 70 18 58 20 40 Z" fill="#F2A25C" />
          <ellipse cx="38" cy="72" rx="8" ry="12" fill="#49AE6E" transform="rotate(-20 38 72)" />
        </svg>
      ),
      small: "Gut unit",
      h: "Gallstones: when does surgery help?",
      meta: "Dr. Kanwal Jeet Singh · 6 min read",
    },
    {
      href: "/services/pregnancy-care/#painless",
      cov: (
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="34" fill="#FDF3E4" stroke="#F2A25C" strokeWidth="3" />
          <path d="M42 38 a10 10 0 1 1 10 12 c12 4 14 18 4 24 c-10 6 -22 0 -22 -10 c0 -8 6 -12 12 -14 c-6 -3 -6 -9 -4 -12 Z" fill="#C4526A" opacity=".8" />
        </svg>
      ),
      small: "Women's unit",
      h: "Painless delivery: how an epidural works",
      meta: "Dr. Nivedita Singh · Pregnancy care",
    },
    {
      href: "/services/fibroids-cysts-gynae-surgery/",
      cov: (
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <path d="M30 34 C30 24 70 24 70 34 C72 56 58 72 52 78 L52 88 L48 88 L48 78 C42 72 28 56 30 34 Z" fill="#F7C6CF" />
          <circle cx="58" cy="44" r="8" fill="#C4526A" />
        </svg>
      ),
      small: "Women's unit",
      h: "Fibroids: what are your options?",
      meta: "Dr. Nivedita Singh · Condition page",
    },
  ];
  return (
    <section id="library">
      <div className="wrap">
        <div className="sec-head reveal rule-draw">
          <span className="eyebrow">Patient guides</span>
          <h2>
            Read before you <em>decide</em>.
          </h2>
          <Rule />
        </div>
        <div className="lib" data-cascade="140">
          {posts.map((p) => (
            <a href={p.href} className="tilt" key={p.h}>
              <div className="cov">{p.cov}</div>
              <small>{p.small}</small>
              <h3>{p.h}</h3>
              <span className="meta">{p.meta}</span>
            </a>
          ))}
        </div>
        <p style={{ marginTop: 18 }}>
          <Link className="link" href="/guides/">
            All patient guides
          </Link>
        </p>
      </div>
    </section>
  );
}

export function Faq() {
  const faqs = [
    ["Do I need an appointment?", "Yes, please book first. Send a WhatsApp or call, and we will confirm a time. This keeps waiting short, because the doctors are often in the operation theatre."],
    ["What should I bring to my first visit?", "All your old reports, scans and prescriptions, a list of the medicines you take, and one family member if you like. If you are pregnant, bring your antenatal card."],
    ["Is keyhole surgery right for me?", <>Many gallbladder, hernia, <Link href="/services/appendix-surgery/">appendix</Link> and gynae operations can be done through small cuts. The doctor decides after examining you and seeing your reports, and explains why one method suits you better.</>],
    ["I am overweight or obese. Should I have weight loss surgery (bariatric surgery), or take weight loss injections like Ozempic or Wegovy, as so many people are doing?", ["Weight loss surgery is not only dangerous, it totally and permanently destroys the anatomy and physiology of your gastrointestinal tract.", "The injections are dangerous too. They do reduce weight, but at the huge cost of serious, lifelong side effects. We would not suggest you go in for either of them.", "To explain the why and the what in your case, we would like to go deeper into your body indices and test results."]],
    ["Should I go to the gym to get fit?", ["Be clear that going to the gym is for body building, not for physical fitness.", "Physical fitness needs more modest activity, like jogging in a park, cycling or swimming, matched to a calculated energy expenditure based on your body indices.", "We specialise in charting out the diet and activity your body needs for physical fitness, based on your body characteristics. We do not recommend going to the gym."]],
    ["Can I have a painless delivery?", "An epidural can be offered to most women in labour. Your doctor and the anaesthetist check that it is safe for you, and you can decide on the day."],
    ["Do you accept health insurance?", <>Please ask at reception for the current list of insurance and cashless panels. <Confirm>insurance and TPA panels</Confirm></>],
    ["What does the consultation cost?", "The consultation fee is shared at the time of booking. Call or WhatsApp and we will tell you before you confirm a time."],
  ];
  return (
    <section className="band sheet">
      <div className="wrap faq-grid">
        <div className="reveal" style={{ display: "grid", gap: 24 }}>
          <div className="sec-head" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Before you book</span>
            <h2>
              Questions we hear <em>often</em>.
            </h2>
          </div>
          <div className="nap">
            <div>
              <b>Address</b>{SITE.address.street}, near the petrol pump, {SITE.address.area}, Jalandhar{" "}
              {SITE.address.pin}
            </div>
            <div>
              <b>OPD</b>{SITE.hoursDisplay}
            </div>
            <div>
              <b>Phone and WhatsApp</b>{SITE.phones[0].label} · {SITE.phones[1].label}
            </div>
            {SITE.profiles.instagram ? (
              <div>
                <b>Instagram</b>
                <InstagramLink />
              </div>
            ) : null}
            <div>
              <b>Emergency</b>
              <span className="em">Medical emergency? Call 108 or 112</span>
            </div>
          </div>
        </div>
        <div className="faq reveal">
          {faqs.map(([q, a], i) => (
            <details key={q as string} name="faq" open={i === 0}>
              <summary>{q}</summary>
              {Array.isArray(a) ? (a as string[]).map((para) => <p key={para}>{para}</p>) : <p>{a}</p>}
            </details>
          ))}
          <p className="reviewer">
            Medically reviewed by Dr. Kanwal Jeet Singh and Dr. Nivedita Singh. Last reviewed November 2026.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Cta() {
  return (
    <section>
      <div className="wrap cta reveal">
        <svg className="ecg" viewBox="0 0 520 60" aria-hidden="true">
          <path pathLength={1} d="M0 34 H170 L184 34 L194 14 L206 54 L216 6 L228 46 L236 34 H330 L340 26 L350 34 H520" />
        </svg>
        <Spectrum />
        <h2>
          Start with a <em>conversation</em>.
        </h2>
        <p className="lede">Tell us what is wrong. We will find the right time and the right doctor.</p>
        <div className="hero-ctas">
          <a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">
            Book a consultation{" "}
            <span className="end">
              <Arrow />
            </span>
          </a>
          <a className="btn" href={`tel:${SITE.phones[0].tel}`}>
            Call {SITE.phones[0].label}
          </a>
          <a className="btn wa" href={bookUrl("a question")} target="_blank" rel="noopener">
            WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}

export function Visit() {
  return (
    <section id="visit" style={{ paddingTop: 0 }}>
      <div className="wrap visit">
        <LazyMap />
        <div className="visit-copy reveal">
          <span className="eyebrow">Find us</span>
          <h2>
            {SITE.address.streetLead}, {SITE.address.streetPhase}, <em>Jalandhar</em>
          </h2>
          <p style={{ color: "var(--ink-2)" }}>{SITE.address.landmark}</p>
          <p style={{ color: "var(--ink-2)", fontSize: 15 }}>
            <Link href="/hospital/">Inside the hospital</Link>
            {" · "}
            <Link href="/outside-jalandhar/">Coming from outside Jalandhar?</Link>
          </p>
          <StatusChip id="status2" />
          <div className="hero-ctas">
            <a className="btn primary" href={mapsUrl("dir")} target="_blank" rel="noopener">
              Get directions{" "}
              <span className="end">
                <Arrow />
              </span>
            </a>
            <a className="btn" href={`tel:${SITE.phones[0].tel}`}>
              Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Service-page option row (opt-row) sample for the styleguide. */
export function OptionRow() {
  return (
    <div className="opts-list" data-cascade="110">
      <div className="opt-row">
        <div className="opt-h">
          <small>Option A</small>
          <b>Watch and wait</b>
        </div>
        <dl>
          <div>
            <dt>Who it suits</dt>
            <dd>Stones found by chance, with no pain or other trouble.</dd>
          </div>
          <div>
            <dt>What it involves</dt>
            <dd>No surgery. You learn which symptoms to look out for, and come back if they start.</dd>
          </div>
          <div>
            <dt>Recovery</dt>
            <dd>Nothing to recover from. The doctor tells you when to come back.</dd>
          </div>
        </dl>
      </div>
      <div className="opt-row">
        <div className="opt-h">
          <small>Option B</small>
          <b>Keyhole gallbladder removal</b>
        </div>
        <dl>
          <div>
            <dt>Who it suits</dt>
            <dd>Gallstones that cause pain, infection or pancreatitis.</dd>
          </div>
          <div>
            <dt>What it involves</dt>
            <dd>The gallbladder and its stones are removed through three or four small cuts, under general anaesthesia.</dd>
          </div>
          <div>
            <dt>Recovery</dt>
            <dd>
              Most people walk the same day and return to light work once comfortable.
            </dd>
          </div>
        </dl>
      </div>
      <div className="opt-row">
        <div className="opt-h">
          <small>Option C</small>
          <b>ERCP first, then surgery</b>
        </div>
        <dl>
          <div>
            <dt>Who it suits</dt>
            <dd>A stone stuck in the bile duct, with jaundice or abnormal liver tests.</dd>
          </div>
          <div>
            <dt>What it involves</dt>
            <dd>A thin camera passed through the mouth clears the duct. The gallbladder is then removed, usually at a planned time.</dd>
          </div>
          <div>
            <dt>Recovery</dt>
            <dd>Depends on how unwell you were. The doctor plans the timing with you.</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

/** Service-page step card (timeline-v) sample for the styleguide. */
export function StepCard() {
  return (
    <ol className="timeline-v">
      <li>
        <b>Admission and checks</b>
        You arrive fasting, the team rechecks your reports and the anaesthetist sees you.
      </li>
      <li>
        <b>The operation</b>
        Keyhole surgery under general anaesthesia, usually under an hour.
      </li>
      <li>
        <b>Same evening</b>
        You walk, take sips, then a light meal. Most people go home the next morning.
      </li>
      <li>
        <b>The first week</b>
        Stitches heal, pain settles, and you return for a check.
      </li>
    </ol>
  );
}
