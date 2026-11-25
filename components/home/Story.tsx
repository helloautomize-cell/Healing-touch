"use client";

import { useEffect, useRef, useState } from "react";
import { Rule, Check } from "@/components/ui/icons";

const STEPS = [
  {
    h: "First, we listen.",
    p: "You tell us what is wrong, in your own words and your own language. When it started, what makes it worse, what you have already tried. Nothing is rushed.",
    sub: "Listening",
    tab: "LISTEN",
  },
  {
    h: "Then, we look closely.",
    p: "A careful examination, and a review of every report you bring. We only order the tests that will change the decision, so nothing is repeated or wasted.",
    sub: "Examining and reading reports",
    tab: "LOOK",
  },
  {
    h: "Together, we plan.",
    p: "We explain what we found in plain words and lay out every option, with what it involves and the recovery. You choose, and you can take time to think.",
    sub: "Planning together",
    tab: "PLAN",
  },
];

const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);

/** An element revealed when the scroll step index reaches its data-at mark. */
function At({
  k,
  at,
  until,
  children,
  className,
}: {
  k: number;
  at: number;
  until?: number;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      data-at={at}
      {...(until !== undefined ? { "data-until": until } : {})}
      className={`${className ?? ""}${k >= at ? " v" : ""}${until !== undefined && k >= until ? " gone" : ""}`}
    >
      {children}
    </div>
  );
}

export default function Story() {
  const wrap = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [k, setK] = useState(1); // data-at reveal index
  const [locals, setLocals] = useState([0.25, 0, 0]);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce.current) setK(9);
    const el = wrap.current;
    if (!el) return;
    let queued = false;
    const frame = () => {
      queued = false;
      if (getComputedStyle(el).height === "auto" || innerWidth <= 900 || reduce.current) return;
      const r = el.getBoundingClientRect();
      const total = r.height - innerHeight;
      const p = clamp(-r.top / total, 0, 0.9999);
      const i = Math.floor(p * 3);
      const local = p * 3 - i;
      setStep(i);
      setK(Math.floor(local * 5.2));
      setLocals((prev) => {
        const next = [0, 0, 0];
        for (let t = 0; t < 3; t++) next[t] = t < i ? 1 : t === i ? local : 0;
        return prev[0] === next[0] && prev[1] === next[1] && prev[2] === next[2] ? prev : next;
      });
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(frame);
      }
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    frame();
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  const go = (i: number) => {
    const el = wrap.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const total = r.height - innerHeight;
    scrollTo({ top: scrollY + r.top + total * (i / 3 + 0.02), behavior: reduce.current ? "auto" : "smooth" });
  };

  return (
    <section id="story" className="band sheet story" style={{ paddingBlock: "clamp(72px,8vw,112px) 0" }}>
      <div className="wrap">
        <div className="story-wrap" id="storyWrap" ref={wrap}>
          <div className="story-sticky">
            <div className="story-copy">
              <span className="eyebrow">Your first visit</span>
              <h2>
                Every visit starts with your <em>story</em>.
              </h2>
              <Rule />
              <div className="tabs-line" role="tablist" aria-label="Consultation steps">
                {STEPS.map((s, i) => (
                  <button key={s.tab} role="tab" aria-selected={step === i} data-step={i} onClick={() => go(i)}>
                    {s.tab}
                    <i style={{ width: `${locals[i] * 100}%` }}></i>
                  </button>
                ))}
              </div>
              <div className="step-text" aria-live="polite">
                <h3 id="st-h">{STEPS[step].h}</h3>
                <p id="st-p">{STEPS[step].p}</p>
              </div>
            </div>
            <div className="stage" id="stage" aria-hidden="true">
              <div className="stage-top">
                <span className="av">HT</span>
                <div>
                  <b>Consultation room</b>
                  <small id="stageSub">{STEPS[step].sub}</small>
                </div>
                <span className="wave">
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </span>
              </div>
              <div className={`frame${step === 0 ? " on" : ""}`} data-f="0">
                <At k={k} at={0} className="bubble me">
                  Pain on the right side after I eat.
                </At>
                <At k={k} at={1} className="bubble">
                  How long has this been happening?
                </At>
                <At k={k} at={2} className="bubble me">
                  About three weeks. Worse after fried food.
                </At>
                <At k={k} at={2} until={3} className="typing">
                  <i></i>
                  <i></i>
                  <i></i>
                </At>
                <At k={k} at={3} className="note">
                  <small>Doctor's note</small>
                  <span className="ink">Right upper abdomen pain after meals, 3 weeks. Fatty food trigger.</span>
                </At>
                <span className="cap">Example only</span>
              </div>
              <div className={`frame${step === 1 ? " on" : ""}`} data-f="1">
                <div className="look">
                  <div className="scan">
                    <svg viewBox="0 0 200 200" aria-hidden="true">
                      <defs>
                        <radialGradient id="lg1" cx=".4" cy=".35">
                          <stop offset="0" stopColor="#F6C9A8" />
                          <stop offset="1" stopColor="#E67817" />
                        </radialGradient>
                        <clipPath id="lensClip">
                          <circle className="lens-c" cx="60" cy="90" r="34" />
                        </clipPath>
                      </defs>
                      <path
                        d="M30 70 C50 40 140 36 168 62 C178 90 150 116 104 122 C70 126 30 108 30 70 Z"
                        fill="url(#lg1)"
                        opacity=".85"
                      />
                      <ellipse cx="98" cy="128" rx="13" ry="20" fill="#49AE6E" transform="rotate(-20 98 128)" />
                      <path
                        d="M112 124 C126 146 132 166 128 196"
                        stroke="#0A7CC2"
                        strokeWidth="5"
                        fill="none"
                        strokeLinecap="round"
                      />
                      <g clipPath="url(#lensClip)">
                        <rect width="200" height="200" fill="#FBF7EF" opacity=".55" />
                        <path
                          d="M30 70 C50 40 140 36 168 62 C178 90 150 116 104 122 C70 126 30 108 30 70 Z"
                          fill="none"
                          stroke="#14283A"
                          strokeWidth="1.4"
                          strokeDasharray="3 4"
                        />
                        <ellipse cx="98" cy="128" rx="13" ry="20" fill="#49AE6E" transform="rotate(-20 98 128)" />
                        <circle cx="96" cy="134" r="4" fill="#F6C200" />
                        <circle cx="101" cy="124" r="3" fill="#F6C200" />
                        <circle cx="92" cy="124" r="2.4" fill="#F6C200" />
                      </g>
                      <g className="lens">
                        <circle cx="60" cy="90" r="34" fill="none" stroke="#14283A" strokeWidth="3" />
                        <path d="M84 114 L104 134" stroke="#14283A" strokeWidth="6" strokeLinecap="round" />
                      </g>
                    </svg>
                  </div>
                  <ul className="checks">
                    {[
                      ["Examination", "Done", false],
                      ["Ultrasound abdomen", "Reviewed", false],
                      ["Blood tests", "Reviewed", false],
                      ["Endoscopy", "Not needed", true],
                    ].map(([t, s, no], i) => (
                      <li key={t as string} data-at={i} className={k >= i ? "v" : ""}>
                        {t} <span className={no ? "no" : ""}>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <svg className="ecg-mini" viewBox="0 0 400 40" aria-hidden="true">
                  <path pathLength={1} d="M0 24 H120 L130 24 L138 8 L148 36 L156 4 L166 30 L172 24 H260 L268 18 L276 24 H400" />
                </svg>
                <span className="cap">Example readings</span>
              </div>
              <div className={`frame${step === 2 ? " on" : ""}`} data-f="2">
                <div className="plan">
                  <svg viewBox="0 0 400 150" aria-hidden="true">
                    <circle cx="40" cy="75" r="14" fill="#A8480A" />
                    <circle className="pulse-c" cx="40" cy="75" r="14" fill="none" stroke="#A8480A" strokeWidth="2" />
                    <path data-at="0" className={`br${k >= 0 ? " v" : ""}`} pathLength={1} d="M54 75 C120 75 130 25 200 25 H346" stroke="#14283A" strokeWidth="2.5" fill="none" />
                    <path data-at="1" className={`br${k >= 1 ? " v" : ""}`} pathLength={1} d="M54 75 H346" stroke="#14283A" strokeWidth="2.5" fill="none" />
                    <path data-at="2" className={`br${k >= 2 ? " v" : ""}`} pathLength={1} d="M54 75 C120 75 130 125 200 125 H346" stroke="#14283A" strokeWidth="2.5" fill="none" />
                    <circle data-at="0" className={`nd${k >= 0 ? " v" : ""}`} cx="356" cy="25" r="9" fill="#FBF7EF" stroke="#14283A" strokeWidth="2.5" />
                    <circle data-at="1" className={`nd${k >= 1 ? " v" : ""}`} cx="356" cy="75" r="9" fill="#FBF7EF" stroke="#14283A" strokeWidth="2.5" />
                    <circle data-at="2" className={`nd${k >= 2 ? " v" : ""}`} cx="356" cy="125" r="9" fill="#FBF7EF" stroke="#14283A" strokeWidth="2.5" />
                  </svg>
                  <div className="opts">
                    <div data-at="0" className={k >= 0 ? "v" : ""}>
                      <b>Option A</b>Diet changes and review in 4 weeks
                    </div>
                    <div data-at="1" className={k >= 1 ? "v" : ""}>
                      <b>Option B</b>Keyhole gallbladder surgery
                    </div>
                    <div data-at="2" className={k >= 2 ? "v" : ""}>
                      <b>Option C</b>More tests first
                    </div>
                  </div>
                  <div data-at="3" className={`choose${k >= 3 ? " v" : ""}`}>
                    <Check />
                    You choose, and you can take time to think.
                  </div>
                </div>
                <span className="cap">Example only</span>
              </div>
            </div>
          </div>
          {/* stacked version (mobile, reduced motion, no JS) */}
          <div className="story-stack">
            <article>
              <span className="eyebrow">01 · Listen</span>
              <h3>First, we listen.</h3>
              <p>You tell us what is wrong, in your own words and your own language. Nothing is rushed.</p>
              <div className="stack-pic">
                <div className="bubble me">Pain on the right side after I eat.</div>
                <div className="bubble">How long has this been happening?</div>
                <div className="note">
                  <small>Doctor's note · Example only</small>
                  Right upper abdomen pain after meals, 3 weeks.
                </div>
              </div>
            </article>
            <article>
              <span className="eyebrow">02 · Look</span>
              <h3>Then, we look closely.</h3>
              <p>
                A careful examination, and a review of every report you bring. We only order the tests that will
                change the decision.
              </p>
              <div className="stack-pic">
                <ul className="checks">
                  <li>
                    Examination <span>Done</span>
                  </li>
                  <li>
                    Ultrasound abdomen <span>Reviewed</span>
                  </li>
                  <li>
                    Endoscopy <span className="no">Not needed</span>
                  </li>
                </ul>
                <small style={{ fontFamily: "var(--label)", fontSize: 11, letterSpacing: ".14em", color: "var(--ink-2)" }}>
                  EXAMPLE READINGS
                </small>
              </div>
            </article>
            <article>
              <span className="eyebrow">03 · Plan</span>
              <h3>Together, we plan.</h3>
              <p>
                We explain what we found, in plain words, and lay out every option with what it involves. You choose,
                and you can take time to think.
              </p>
              <div className="stack-pic">
                <div className="opts">
                  <div>
                    <b>Option A</b>Diet and review
                  </div>
                  <div>
                    <b>Option B</b>Keyhole surgery
                  </div>
                  <div>
                    <b>Option C</b>More tests
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
