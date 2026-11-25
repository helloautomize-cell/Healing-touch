"use client";

import { useEffect, useRef, useState } from "react";
import { Rule } from "@/components/ui/icons";
import { WeekChart } from "@/components/site/StatusChip";
import { imgDims } from "@/lib/img-dims";
import { SITE } from "@/lib/site-config";
import { useUntilFound } from "@/lib/until-found";

const PHOTOS = [
  { src: "/images/clinic/theatre.jpg", alt: "The operation theatre at Healing Touch Hospital", cap: "Operation theatre", pos: undefined },
  { src: "/images/clinic/high-care-room.jpg", alt: "The high-care room with monitors and a ventilator", cap: "High-care room", pos: undefined },
  { src: "/images/clinic/endoscopy-tower.jpg", alt: "Endoscopy and keyhole surgery equipment", cap: "Endoscopy", pos: "50% 30%" },
];

const ABC = [
  <><b>Wait and watch.</b> A review date, and what to look out for in the meantime.</>,
  <><b>Medicines first.</b> What they do, how long to take them, and when to come back.</>,
  <><b>A procedure.</b> What happens on the day, the recovery, and the follow-up visits.</>,
];

function PhotoTile() {
  const [i, setI] = useState(0);
  const [run, setRun] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const show = (n: number) => {
    const next = ((n % PHOTOS.length) + PHOTOS.length) % PHOTOS.length;
    setI(next);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setRun(false);
    requestAnimationFrame(() => setRun(true));
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => show(next + 1), 5000);
  };
  useEffect(() => {
    show(0);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <figure className="tile photo t1 bx-photos tilt glowy" style={{ margin: 0 }} id="bxPhotos">
      {PHOTOS.map((p, k) => (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img key={p.src} className={k === i ? "on" : ""} src={p.src} alt={p.alt} loading="lazy" {...imgDims(p.src)} {...(p.pos ? { style: { objectPosition: p.pos } } : {})} />
      ))}
      <figcaption className="bx-chips" role="group" aria-label="Choose a photo">
        {PHOTOS.map((p, k) => (
          <button key={p.cap} type="button" aria-pressed={k === i} onClick={(e) => { e.preventDefault(); show(k); }}>
            {p.cap}
          </button>
        ))}
      </figcaption>
      <span className="bx-timer">
        <i className={run ? "run" : ""}></i>
      </span>
    </figure>
  );
}

function Breathe() {
  const [inh, setInh] = useState(true);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setInh((v) => !v), 4000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="breathe" aria-hidden="true">
      <span></span>
      <b id="breatheTxt">{inh ? "Breathe in" : "Breathe out"}</b>
    </div>
  );
}

function Abc() {
  const [i, setI] = useState(0);
  const [swap, setSwap] = useState(false);
  const at = useRef<ReturnType<typeof setInterval> | null>(null);
  const txts = useRef<HTMLDivElement>(null);
  const sel = (n: number, user: boolean) => {
    setI(((n % 3) + 3) % 3);
    setSwap(false);
    requestAnimationFrame(() => setSwap(true));
    if (at.current) clearInterval(at.current);
    if (!user && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      at.current = setInterval(() => sel(i + 1, false), 3800);
  };
  useUntilFound(txts, (k) => sel(+k, true));
  useEffect(() => {
    sel(0, false);
    return () => {
      if (at.current) clearInterval(at.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="tile t5 tilt glowy" id="abc">
      <span className="t-label">Options, not pressure</span>
      <div className="abc" role="tablist" aria-label="Example options">
        {["A", "B", "C"].map((l, k) => (
          <span key={l} style={{ display: "contents" }}>
            {k > 0 && <span aria-hidden="true">·</span>}
            <button role="tab" aria-selected={k === i} data-i={k} onClick={() => sel(k, true)} onMouseEnter={() => sel(k, true)}>
              {l}
            </button>
          </span>
        ))}
      </div>
      {/* All three tab texts stay in the HTML; inactive ones are hidden, not
          unmounted (SEO standard S4.3). useUntilFound makes find-in-page open
          the right tab. */}
      <div ref={txts} aria-live="polite">
        {ABC.map((t, k) => (
          <p key={k} data-uf={String(k)} className={`abc-txt${k === i && swap ? " swap" : ""}`} hidden={k !== i}>
            {t}
          </p>
        ))}
      </div>
      <p style={{ color: "var(--ink-2)", fontSize: 14.5, margin: 0 }}>Example only. Every option is written down before you choose.</p>
    </div>
  );
}

export default function Bento() {
  return (
    <section id="hospital" className="band sheet">
      <div className="wrap">
        <div className="sec-head reveal rule-draw">
          <span className="eyebrow">The hospital</span>
          <h2>
            A small hospital. <em>Serious</em> care.
          </h2>
          <Rule />
        </div>
        <div className="bento" data-cascade="80">
          <PhotoTile />
          <div className="tile t2 tilt glowy reveal">
            <span className="t-label">Hours this week</span>
            <h3>
              Open, <em>every day</em>.
            </h3>
            <WeekChart />
            <span style={{ fontSize: 13.5, color: "var(--ink-2)" }}>
              Open 24 hours
            </span>
          </div>
          <div className="tile t3 dark spot-light">
            <span className="t-label">No rush</span>
            <h3>
              Think it over <em>at home</em>.
            </h3>
            <Breathe />
            <p style={{ opacity: 0.85, fontSize: 16 }}>Unless it is an emergency, nobody is asked to decide on surgery in the consulting room.</p>
          </div>
          <figure className="tile photo t4 para tilt" style={{ margin: 0, minHeight: 260 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-parallax="0.08" src="/images/clinic/waiting-colour.jpg" alt="Red, yellow and teal chairs by a large window" loading="lazy" width={1400} height={933} />
            <figcaption className="cap">Waiting by the window</figcaption>
          </figure>
          <Abc />
          <figure className="tile photo t6 tilt" style={{ margin: 0, minHeight: 260 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/clinic/newborn-warmer-2.jpg" alt="A newborn warmer in the labour room" loading="lazy" style={{ objectPosition: "50% 40%" }} width={933} height={1400} />
            <figcaption className="cap">Newborn warmer</figcaption>
          </figure>
          <div className="tile t7 tilt glowy">
            <div className="yrs">
              <svg className="yr-ring" viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="52" fill="none" stroke="var(--line)" strokeWidth="8" />
                <circle className="ln" pathLength={1} cx="60" cy="60" r="52" fill="none" stroke="var(--accent)" strokeWidth="8" strokeLinecap="round" transform="rotate(-90 60 60)" />
              </svg>
              <div>
                <span className="t-label">Caring in Jalandhar for</span>
                <div className="big-num">
                  <span data-years-since={`${SITE.founded.year}-${SITE.founded.month}`}>15</span> years
                </div>
                <p style={{ color: "var(--ink-2)", fontSize: 16, margin: 0 }}>Open since May {SITE.founded.year} in {SITE.address.area}.</p>
              </div>
            </div>
          </div>
          <a className="tile t8 tilt glowy bx-map" href="#visit" style={{ textDecoration: "none" }}>
            <svg className="mini-map" viewBox="0 0 240 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="240" height="120" rx="16" fill="#F3ECDD" />
              <g stroke="#FBF7EF" strokeWidth="10" fill="none"><path d="M-10 84 L250 60" /><path d="M80 -10 L96 130" /><path d="M170 -10 L160 130" /></g>
              <path className="route" d="M20 104 C60 100 70 76 96 72 C120 68 130 62 150 60" fill="none" stroke="#A8480A" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="4 6" />
              <g className="pin"><path d="M150 28 C140 28 134 35 134 43 C134 54 150 66 150 66 C150 66 166 54 166 43 C166 35 160 28 150 28Z" fill="#A8480A" /><circle cx="150" cy="43" r="5" fill="#FBF7EF" /></g>
              <ellipse className="pin-sh" cx="150" cy="68" rx="8" ry="2.5" fill="#14283A" opacity=".2" />
            </svg>
            <span className="t-label">Find us</span>
            <h3>
              {SITE.address.streetLead}, <em>{SITE.address.streetPhase}</em>
            </h3>
            <p style={{ color: "var(--ink-2)", fontSize: 16, margin: 0 }}>
              {SITE.address.landmark} <span className="link">Get directions</span>
            </p>
          </a>
        </div>
      </div>
    </section>
  );
}
