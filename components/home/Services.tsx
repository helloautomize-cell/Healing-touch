"use client";

import { useRef, useState } from "react";
import { CardIll, type CardKey } from "@/components/illustrations";
import { askUrl } from "@/lib/whatsapp";
import { useUntilFound } from "@/lib/until-found";
import { Confirm } from "@/components/ui/Confirm";
import { Rule } from "@/components/ui/icons";

type Key = "gall" | "hernia" | "piles" | "scope" | "complex" | "preg" | "gyn" | "fert";

const CARD: Record<Key, { tag: string; title: React.ReactNode; line: string; b: string; d: string; a: string }> = {
  gall: { tag: "Gut unit", title: <>Gallstones, <em>explained</em>.</>, line: "Most gallstones that cause pain are treated by removing the gallbladder through small cuts.", b: "Ultrasound and blood tests", d: "Keyhole surgery under general anaesthesia", a: "Home when you are comfortable" },
  hernia: { tag: "Gut unit", title: <>Hernia, <em>repaired</em>.</>, line: "A mesh strengthens the weak spot so the bulge does not return.", b: "Examination, sometimes a scan", d: "Mesh repair, open or keyhole", a: "Light work in a week or two" },
  piles: { tag: "Gut unit", title: <>Piles, <em>gently</em> treated.</>, line: "Many cases settle with diet and medicines. Others need a short procedure.", b: "A gentle examination", d: "Banding, stapler or surgery", a: "Diet, fibre and a follow-up" },
  scope: { tag: "Gut unit", title: <>A look <em>inside</em>.</>, line: "A thin camera shows the food pipe, stomach or bowel, and many problems are treated in the same sitting.", b: "Fasting for six hours", d: "Sedation, 10 to 30 minutes", a: "Results explained the same day" },
  complex: { tag: "Gut unit", title: <>A <em>second</em> look.</>, line: "Bring every report from your earlier treatment. We go through it with you before suggesting anything.", b: "All old reports and scans", d: "Further tests if needed", a: "A written plan and options" },
  preg: { tag: "Women's unit", title: <>Nine months, <em>planned</em>.</>, line: "Regular visits, scans and tests, with closer care when a pregnancy is high risk.", b: "Booking visit and first scan", d: "Checks every few weeks", a: "Birth plan and after-care" },
  gyn: { tag: "Women's unit", title: <>Fibroids and cysts, <em>explained</em>.</>, line: "Not every fibroid or cyst needs surgery. We explain when it does, and which kind.", b: "Examination and ultrasound", d: "Medicines or keyhole surgery", a: "Usually one or two nights" },
  fert: { tag: "Women's unit", title: <>Trying for a <em>baby</em>.</>, line: "Both partners are checked together, and each step of treatment is explained.", b: "Tests for both partners", d: "Medicines, tube test or IUI", a: "Review after each cycle" },
};

const OPTIONS: { value: Key; label: string }[] = [
  { value: "gall", label: "I have gallstones" },
  { value: "hernia", label: "I have a hernia" },
  { value: "piles", label: "I have piles or a fissure" },
  { value: "scope", label: "I need an endoscopy" },
  { value: "complex", label: "I need a second opinion after surgery" },
  { value: "preg", label: "I am pregnant" },
  { value: "gyn", label: "I have fibroids or a cyst" },
  { value: "fert", label: "we are trying for a baby" },
];

const ITEMS: { key: Key; small: string; h: string; body: React.ReactNode; tags: string[]; ask: string; href: string }[] = [
  { key: "gall", small: "Liver and gallbladder", h: "Gallbladder and bile duct", body: "Pain after meals from gallstones, stones in the bile duct and jaundice. Keyhole gallbladder removal, ERCP to clear the duct, and repair of bile duct injuries after earlier surgery.", tags: ["Gallstones", "Bile duct stones", "Jaundice", "Bile duct injury"], ask: "gallbladder and bile duct treatment", href: "/services/gallbladder-stones/" },
  { key: "hernia", small: "Belly wall", h: "Hernia repair", body: "Groin, navel and scar hernias, including large and repeat hernias. Mesh repair, open or by keyhole surgery.", tags: ["Inguinal hernia", "Umbilical hernia", "Incisional hernia"], ask: "hernia repair", href: "/services/" },
  { key: "piles", small: "Bowel", h: "Piles, fissure and fistula", body: "Bleeding, pain or swelling near the anus. Many cases settle with diet and medicines; others need banding, a stapler procedure or surgery.", tags: ["Piles", "Fissure", "Fistula", "Rectal prolapse"], ask: "piles, fissure or fistula treatment", href: "/services/" },
  { key: "scope", small: "In-house", h: "Endoscopy, colonoscopy and ERCP", body: "A thin camera to look inside the food pipe, stomach and bowel, take samples, stop bleeding, stretch narrowings, remove polyps and place stents.", tags: ["Upper GI endoscopy", "Colonoscopy", "ERCP", "Variceal banding"], ask: "an endoscopy", href: "/services/" },
  { key: "complex", small: "Complex care", h: "GI cancer and repeat surgery", body: "Surgery for cancers of the food pipe, stomach, liver, pancreas and colon, and care for problems after an earlier operation, such as bile leaks and bowel fistulas.", tags: ["Oesophagus and stomach", "Pancreas (Whipple)", "Colon and rectum", "After earlier surgery"], ask: "a second opinion about GI surgery", href: "/services/" },
];

const WOMEN_ITEMS: typeof ITEMS = [
  { key: "preg", small: "Pregnancy and birth", h: "Pregnancy and delivery", body: "Care from the first visit to after birth: normal delivery, painless delivery with an epidural, caesarean section and closer care for high-risk pregnancies.", tags: ["Normal delivery", "Painless delivery", "Caesarean", "High-risk pregnancy"], ask: "pregnancy care", href: "/services/pregnancy-care/" },
  { key: "gyn", small: "Gynaecology", h: "Fibroids, cysts and gynae surgery", body: "Heavy or painful periods, fibroids, ovarian cysts, prolapse and ectopic pregnancy. Keyhole and open surgery, including hysterectomy when it is the right choice.", tags: ["Fibroids", "Ovarian cysts", "Prolapse", "Hysterectomy"], ask: "gynaecology treatment", href: "/services/" },
  { key: "fert", small: "Fertility", h: "Help to conceive", body: <>A check-up for both partners, tests of the tubes and womb, and treatment from medicines to IUI. <Confirm>IVF on site and ART registration</Confirm></>, tags: ["Couple check-up", "Tube test", "IUI"], ask: "fertility treatment", href: "/services/" },
];

export default function Services() {
  const [key, setKey] = useState<Key>("gall");
  const [swap, setSwap] = useState(false);
  const acc = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLElement>(null);

  const select = (k: Key) => {
    setKey(k);
    setSwap(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setSwap(true)));
    const el = acc.current?.querySelector(`details[data-key='${k}']`);
    if (el && el.getBoundingClientRect().top > innerHeight * 0.8)
      el.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  useUntilFound(card, (k) => select(k as Key));

  const onToggle = (k: Key) => (e: React.SyntheticEvent<HTMLDetailsElement>) => {
    if (e.currentTarget.open) {
      // close siblings after toggle settles
      acc.current?.querySelectorAll("details").forEach((d) => {
        if (d.dataset.key !== k) d.open = false;
      });
      select(k);
    }
  };

  const renderDetails = (it: (typeof ITEMS)[number], first: boolean) => (
    <details key={it.key} data-key={it.key} open={first} onToggle={onToggle(it.key)}>
      <summary>
        <div>
          <small>{it.small}</small>
          <h3>{it.h}</h3>
        </div>
        <span className="pm" aria-hidden="true"></span>
      </summary>
      <div className="body">
        <p>{it.body}</p>
        <div className="tags">
          {it.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="row-ctas">
          <a className="btn wa small" target="_blank" rel="noopener" href={askUrl(it.ask)}>
            Ask about this
          </a>
          <a className="link" href={it.href}>
            Read the full guide
          </a>
        </div>
      </div>
    </details>
  );

  return (
    <section id="services">
      <div className="wrap">
        <div className="sec-head reveal rule-draw">
          <span className="eyebrow">What we treat</span>
          <h2>
            Start with what is <em>bothering</em> you.
          </h2>
          <Rule />
        </div>
        <div className="finder reveal">
          <label htmlFor="finder">Right now,</label>
          <select id="finder" value={key} onChange={(e) => select(e.target.value as Key)}>
            {OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <span>Here is where to start.</span>
        </div>
        <div className="svc-grid">
          <figure className={`svc-card${swap ? " swap" : ""}`} id="svcCard" style={{ margin: 0 }} ref={card}>
            {/* Every finder's result stays in the HTML (SEO standard S4.7):
                inactive variants are hidden, not unmounted. */}
            {OPTIONS.map((o) => {
              const cc = CARD[o.value];
              return (
                <div key={o.value} data-uf={o.value} className="svc-variant" hidden={o.value !== key}>
                  <span className="tag">{cc.tag}</span>
                  <div className="ill-box">
                    <CardIll k={o.value as CardKey} />
                  </div>
                  <h3>{cc.title}</h3>
                  <p style={{ color: "var(--ink-2)" }}>{cc.line}</p>
                  <div className="bda">
                    <div>
                      <b>Before</b>
                      <span>{cc.b}</span>
                    </div>
                    <div>
                      <b>During</b>
                      <span>{cc.d}</span>
                    </div>
                    <div>
                      <b>After</b>
                      <span>{cc.a}</span>
                    </div>
                  </div>
                </div>
              );
            })}
            <figcaption>A typical path. Every patient's plan is made for them.</figcaption>
          </figure>
          <div className="acc" id="acc" ref={acc}>
            <p className="unit-label">Gut unit · Dr. Kanwal Jeet Singh</p>
            {ITEMS.map((it, i) => renderDetails(it, i === 0))}
            <p className="unit-label">Women's unit · Dr. Nivedita Singh</p>
            {WOMEN_ITEMS.map((it) => renderDetails(it, false))}
          </div>
        </div>
      </div>
    </section>
  );
}
