"use client";

import { useState } from "react";
import { Confirm } from "@/components/ui/Confirm";

type Unit = "gut" | "women";

const CH: Record<Unit, string[]> = {
  gut: ["Food pipe", "Stomach", "Liver and gallbladder", "Pancreas", "Bowel", "Belly wall"],
  women: ["Before pregnancy", "First weeks", "Months two to nine", "Birth and after"],
};

const CHAPTERS: { unit: Unit; ch: number; brow: string; title: React.ReactNode; body: string; chips: { label: React.ReactNode; href: string }[] }[] = [
  { unit: "gut", ch: 0, brow: "Digestive system · 01 Food pipe", title: <>When swallowing <em>hurts</em>.</>, body: "The oesophagus carries food from the mouth to the stomach. Reflux, a tight lower valve (achalasia), narrowing after acid injury and tumours can all make swallowing hard.", chips: [{ label: "Endoscopy and dilatation", href: "#services" }, { label: "Reflux and achalasia surgery", href: "#services" }] },
  { unit: "gut", ch: 1, brow: "Digestive system · 02 Stomach", title: <>The stomach, <em>up close</em>.</>, body: "Burning pain, vomiting blood, black stools or weight loss need a look inside. An endoscopy shows ulcers, bleeding points and growths, and many can be treated in the same sitting.", chips: [{ label: "Upper GI endoscopy", href: "#services" }, { label: "Ulcer and bleeding care", href: "#services" }, { label: "Stomach cancer surgery", href: "#services" }] },
  { unit: "gut", ch: 2, brow: "Digestive system · 03 Liver and gallbladder", title: <>Stones that <em>block</em> the way.</>, body: "Gallstones cause pain after meals, and a stone that slips into the bile duct can cause jaundice. Keyhole surgery removes the gallbladder; ERCP clears stones from the duct without a cut.", chips: [{ label: "Gallbladder surgery", href: "#services" }, { label: "ERCP", href: "#services" }, { label: "Bile duct injury repair", href: "#services" }] },
  { unit: "gut", ch: 3, brow: "Digestive system · 04 Pancreas", title: <>A small organ, <em>serious</em> trouble.</>, body: "Pancreatitis can be sudden and severe, or slow and painful for years. Tumours near the pancreas often show as painless jaundice. Both need a team that sees them often.", chips: [{ label: "Pancreatitis care", href: "#services" }, { label: "Whipple surgery", href: "#services" }] },
  { unit: "gut", ch: 4, brow: "Digestive system · 05 Bowel", title: <>From piles to the <em>colon</em>.</>, body: "Bleeding, pain while passing stool, a change in habit or a lump near the anus are common and treatable. We examine gently and explain before any procedure.", chips: [{ label: "Piles, fissure, fistula", href: "#services" }, { label: "Colonoscopy", href: "#services" }, { label: "Colitis and colon cancer surgery", href: "#services" }] },
  { unit: "gut", ch: 5, brow: "Digestive system · 06 Belly wall", title: <>A bulge that <em>comes and goes</em>.</>, body: "A hernia is a weak spot in the muscle wall, in the groin, at the navel or along an old scar. Most are repaired with a mesh, often by keyhole surgery.", chips: [{ label: "Hernia repair", href: "#services" }, { label: "Large and repeat hernias", href: "#services" }] },
  { unit: "women", ch: 0, brow: "Women's health · 01 Before pregnancy", title: <>When pregnancy <em>takes time</em>.</>, body: "We check both partners together, look for blocked tubes, fibroids, cysts and hormone problems, and explain each step of treatment, from simple medicines to IUI.", chips: [{ label: "Fertility check for couples", href: "#services" }, { label: "Laparoscopy and hysteroscopy", href: "#services" }, { label: <>IUI <Confirm>IVF</Confirm></>, href: "#services" }] },
  { unit: "women", ch: 1, brow: "Women's health · 02 First weeks", title: <>The first <em>twelve</em> weeks.</>, body: "Confirming the pregnancy, the first scan, blood tests and folic acid. Pain or bleeding in early pregnancy needs a same-day check, because it can mean a pregnancy outside the womb.", chips: [{ label: "Pregnancy care", href: "#services" }, { label: "Ectopic pregnancy", href: "#services" }] },
  { unit: "women", ch: 2, brow: "Women's health · 03 Months two to nine", title: <>Watching a baby <em>grow</em>.</>, body: "Regular checks of blood pressure, sugar and the baby's growth. Diabetes, high blood pressure, twins or a past loss make a pregnancy high risk, and we plan more closely.", chips: [{ label: "High-risk pregnancy", href: "#services" }, { label: "Antenatal visits", href: "#services" }] },
  { unit: "women", ch: 3, brow: "Women's health · 04 Birth and after", title: <>Ready for the <em>day</em>.</>, body: "We support normal birth and offer an epidural for pain relief. The labour room sits beside the operation theatre, so a caesarean, if needed, is close at hand.", chips: [{ label: "Normal delivery", href: "#services" }, { label: "Painless delivery", href: "#services" }, { label: "Caesarean section", href: "#services" }] },
];

const PILLS: { pill: string; left: string; top: string; label: string }[] = [
  { pill: "gut-1", left: "58%", top: "30%", label: "Stomach" },
  { pill: "gut-0", left: "58%", top: "6%", label: "Food pipe (oesophagus)" },
  { pill: "gut-2", left: "2%", top: "30%", label: "Liver and gallbladder" },
  { pill: "gut-3", left: "62%", top: "50%", label: "Pancreas" },
  { pill: "gut-4", left: "4%", top: "60%", label: "Small and large bowel" },
  { pill: "gut-5", left: "2%", top: "84%", label: "Groin and belly wall" },
  { pill: "women-0", left: "2%", top: "52%", label: "Womb, tubes and ovaries" },
  { pill: "women-1", left: "58%", top: "54%", label: "Early pregnancy" },
  { pill: "women-2", left: "60%", top: "30%", label: "Growing baby" },
  { pill: "women-3", left: "60%", top: "78%", label: "Birth canal" },
];

export default function Explainer() {
  const [unit, setUnit] = useState<Unit>("gut");
  const [ch, setCh] = useState(1);

  const pick = (u: Unit) => {
    setUnit(u);
    setCh(0);
  };

  return (
    <section className="explainer" id="explainer" style={{ background: "var(--paper-2)", paddingTop: "clamp(48px,6vw,80px)" }}>
      <div className="wrap">
        <div className="panel spot-light">
          <span className="eyebrow">Inside your body · What we treat</span>
          <h2 style={{ marginTop: 14 }}>
            Know the part. Understand the <em>problem</em>.
          </h2>
          <div className="unit-switch" role="tablist" aria-label="Choose a unit">
            <button role="tab" aria-selected={unit === "gut"} onClick={() => pick("gut")}>
              Digestive system
            </button>
            <button role="tab" aria-selected={unit === "women"} onClick={() => pick("women")}>
              Women's health
            </button>
          </div>
          <div className="ex-grid">
            <div className="ex-art" id="exArt" data-active={unit === "gut" ? ch : undefined} aria-hidden="true">
              <svg id="artGut" viewBox="0 0 400 470" {...(unit !== "gut" ? { hidden: true } : {})}>
                <defs>
                  <radialGradient id="gLiver" cx=".35" cy=".3"><stop offset="0" stopColor="#F2A25C" /><stop offset="1" stopColor="#B4510C" /></radialGradient>
                  <radialGradient id="gStom" cx=".4" cy=".35"><stop offset="0" stopColor="#F7B9C0" /><stop offset="1" stopColor="#C4526A" /></radialGradient>
                  <radialGradient id="gPan" cx=".4" cy=".4"><stop offset="0" stopColor="#FCE38A" /><stop offset="1" stopColor="#E0A800" /></radialGradient>
                  <linearGradient id="gBowel" x1="0" x2="1"><stop offset="0" stopColor="#E9A0A6" /><stop offset="1" stopColor="#C96B78" /></linearGradient>
                </defs>
                <path d="M120 20 C110 70 70 90 64 150 C58 220 70 300 80 360 C88 410 120 450 200 455 C280 450 312 410 320 360 C330 300 342 220 336 150 C330 90 290 70 280 20" fill="none" stroke="rgba(246,239,226,.22)" strokeWidth="2" />
                <g className={`organ${ch === 5 ? " on" : ""}`} data-ch="5"><path d="M110 360 C96 380 110 400 140 396 L170 380" fill="none" stroke="rgba(246,239,226,.5)" strokeWidth="3" strokeDasharray="5 6" /><path d="M290 360 C304 380 290 400 260 396 L230 380" fill="none" stroke="rgba(246,239,226,.5)" strokeWidth="3" strokeDasharray="5 6" /><circle cx="120" cy="372" r="16" fill="none" stroke="#F2A25C" strokeWidth="3" /></g>
                <g className={`organ${ch === 4 ? " on" : ""}`} data-ch="4">
                  <path d="M150 380 L140 300 C138 284 150 276 166 278 L288 280 C304 281 312 292 310 306 L300 380 C298 404 270 412 236 412 L214 418 L212 448" fill="none" stroke="url(#gBowel)" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M178 312 C200 296 236 300 256 314 C276 330 250 346 226 340 C200 334 180 350 194 366 C208 382 246 376 266 362 C280 352 276 334 262 330" fill="none" stroke="#E8B7BC" strokeWidth="12" strokeLinecap="round" />
                </g>
                <g className={`organ${ch === 3 ? " on" : ""}`} data-ch="3"><path d="M178 262 C212 250 262 250 302 240 C308 250 298 264 282 268 C242 274 206 280 180 278 C170 276 170 266 178 262 Z" fill="url(#gPan)" /></g>
                <g className={`organ${ch === 2 ? " on" : ""}`} data-ch="2"><path d="M108 150 C150 126 232 130 238 150 C234 176 200 200 150 212 C120 216 98 196 108 150 Z" fill="url(#gLiver)" /><ellipse cx="166" cy="214" rx="12" ry="19" transform="rotate(-25 166 214)" fill="#49AE6E" /></g>
                <g className={`organ${ch === 1 ? " on" : ""}`} data-ch="1"><path d="M214 152 C252 140 294 160 296 202 C298 242 264 264 232 260 C212 258 204 244 208 230 C226 236 250 232 256 214 C262 196 242 178 222 184 Z" fill="url(#gStom)" /></g>
                <g className={`organ${ch === 0 ? " on" : ""}`} data-ch="0"><path d="M200 30 C200 80 204 116 216 154" fill="none" stroke="#E8B7BC" strokeWidth="14" strokeLinecap="round" /></g>
              </svg>
              <svg id="artWomen" viewBox="0 0 400 470" {...(unit !== "women" ? { hidden: true } : {})}>
                <defs>
                  <radialGradient id="gWomb" cx=".45" cy=".4"><stop offset="0" stopColor="#F7C6CF" /><stop offset="1" stopColor="#C4526A" /></radialGradient>
                  <radialGradient id="gSac" cx=".45" cy=".4"><stop offset="0" stopColor="#FDF3E4" /><stop offset="1" stopColor="#F2C9A0" /></radialGradient>
                </defs>
                <path d="M120 20 C110 70 70 90 64 150 C58 220 70 300 80 360 C88 410 120 450 200 455 C280 450 312 410 320 360 C330 300 342 220 336 150 C330 90 290 70 280 20" fill="none" stroke="rgba(246,239,226,.22)" strokeWidth="2" />
                <g className={`organ${ch === 0 ? " on" : ""}`} data-ch="0" style={{ display: ch === 0 ? "" : "none" }}>
                  <path d="M150 290 C110 270 92 262 80 276 M250 290 C290 270 308 262 320 276" fill="none" stroke="#F7C6CF" strokeWidth="9" strokeLinecap="round" />
                  <ellipse cx="74" cy="290" rx="18" ry="13" fill="#F2A25C" /><ellipse cx="326" cy="290" rx="18" ry="13" fill="#F2A25C" />
                  <path d="M150 280 C150 262 250 262 250 280 C252 330 226 370 212 384 L212 410 L188 410 L188 384 C174 370 148 330 150 280 Z" fill="url(#gWomb)" />
                </g>
                <g className={`organ${ch === 1 ? " on" : ""}`} data-ch="1" style={{ display: ch === 1 ? "" : "none" }}><path d="M146 300 C140 250 260 250 254 300 C256 350 228 384 212 396 L212 418 L188 418 L188 396 C172 384 144 350 146 300 Z" fill="url(#gWomb)" /><circle cx="200" cy="310" r="30" fill="url(#gSac)" /><path d="M192 300 a8 8 0 1 1 10 8 c8 4 8 14 0 18 c-8 2 -14 -4 -12 -10 Z" fill="#C4526A" opacity=".85" /></g>
                <g className={`organ${ch === 2 ? " on" : ""}`} data-ch="2" style={{ display: ch === 2 ? "" : "none" }}><path d="M120 280 C110 170 290 170 280 280 C282 360 236 400 212 412 L212 432 L188 432 L188 412 C164 400 118 360 120 280 Z" fill="url(#gWomb)" /><ellipse cx="200" cy="284" rx="66" ry="78" fill="url(#gSac)" /><path d="M196 236 a22 22 0 1 1 18 30 c26 12 30 50 6 66 c-24 14 -52 2 -54 -22 c-2 -20 12 -30 26 -36 c-8 -8 -6 -26 4 -38 Z" fill="#C4526A" opacity=".85" /></g>
                <g className={`organ${ch === 3 ? " on" : ""}`} data-ch="3" style={{ display: ch === 3 ? "" : "none" }}><circle cx="200" cy="250" r="70" fill="url(#gSac)" /><path d="M170 214 a26 26 0 1 1 30 26 c34 6 46 46 28 70 c-16 22 -60 22 -74 -6 c-12 -24 4 -50 26 -58 c-14 -6 -18 -20 -10 -32 Z" fill="#C4526A" opacity=".85" /><path d="M110 360 C150 340 250 340 290 360" fill="none" stroke="#F2A25C" strokeWidth="3" strokeDasharray="5 6" /></g>
              </svg>
              {PILLS.map((p) => (
                <span key={p.pill} className={`pill${p.pill === `${unit}-${ch}` ? " on" : ""}`} style={{ left: p.left, top: p.top }} data-pill={p.pill}>
                  {p.label}
                </span>
              ))}
            </div>
            <div className="ex-text" id="exText">
              {CHAPTERS.map((c) => (
                <div key={`${c.unit}-${c.ch}`} className={`ex-chapter${c.unit === unit && c.ch === ch ? " on" : ""}`} data-unit={c.unit} data-ch={c.ch}>
                  <span className="eyebrow">{c.brow}</span>
                  <h3>{c.title}</h3>
                  <p>{c.body}</p>
                  <div className="chips">
                    {c.chips.map((chip, i) => (
                      <a href={chip.href} key={i}>{chip.label}</a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="ch-tabs" role="tablist" aria-label="Chapters" id="chTabs">
            {CH[unit].map((name, i) => (
              <button key={name} role="tab" aria-selected={i === ch} onClick={() => setCh(i)}>
                <b>0{i + 1}</b>
                {name}
              </button>
            ))}
          </div>
          <p className="ex-note">
            Simplified medical illustration for explanation only. Sex determination and sex selection are not done
            at this centre.
          </p>
        </div>
      </div>
    </section>
  );
}
