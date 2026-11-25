"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import { imgDims } from "@/lib/img-dims";

const SLIDES = [
  { src: "/images/clinic/entrance-sign.jpg", alt: "The signboard and entrance of Healing Touch Hospital", cap: "The entrance, Golden Avenue", pos: undefined },
  { src: "/images/clinic/operation-theatre-2.jpg", alt: "The operation theatre with lights and monitors", cap: "Operation theatre, second view", pos: undefined },
  { src: "/images/clinic/consultation-office.jpg", alt: "The consultation office with a desk and an anatomy chart", cap: "Consultation office", pos: undefined },
  { src: "/images/clinic/endoscopy-tower.jpg", alt: "The endoscopy and laparoscopy equipment stack", cap: "Endoscopy and keyhole surgery equipment", pos: "50% 35%" },
  { src: "/images/clinic/high-care-room.jpg", alt: "A twin high-care room with monitors and a ventilator", cap: "High-care room", pos: undefined },
  { src: "/images/clinic/private-room.jpg", alt: "A private room with a bed and television", cap: "Private room", pos: undefined },
  { src: "/images/clinic/ward-curtains.jpg", alt: "A ward with blue curtains between the beds", cap: "Ward", pos: "50% 45%" },
  { src: "/images/clinic/waiting-stone.jpg", alt: "Steel waiting chairs against a stone wall", cap: "Waiting area", pos: undefined },
];

export default function Carousel() {
  const track = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState(0);
  const [playing, setPlaying] = useState(true);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const reduce = useRef(false);

  const idx = () => {
    const t = track.current;
    if (!t) return 0;
    const l = t.scrollLeft;
    let best = 0;
    let bd = 1e9;
    Array.from(t.children).forEach((s, i) => {
      const el = s as HTMLElement;
      const dd = Math.abs(el.offsetLeft - t.offsetLeft - l);
      if (dd < bd) {
        bd = dd;
        best = i;
      }
    });
    return best;
  };

  const go = (i: number) => {
    const t = track.current;
    if (!t) return;
    const n = SLIDES.length;
    const next = ((i % n) + n) % n;
    const s = t.children[next] as HTMLElement;
    t.scrollTo({ left: s.offsetLeft - t.offsetLeft, behavior: reduce.current ? "auto" : "smooth" });
  };

  useEffect(() => {
    reduce.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setPlaying(!reduce.current);
    const t = track.current!;
    const mark = () => setCur(idx());
    const onScroll = () => {
      clearTimeout((t as unknown as { _t?: ReturnType<typeof setTimeout> })._t);
      (t as unknown as { _t?: ReturnType<typeof setTimeout> })._t = setTimeout(mark, 80);
    };
    t.addEventListener("scroll", onScroll, { passive: true });
    mark();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(idx() + 1);
      if (e.key === "ArrowLeft") go(idx() - 1);
    };
    t.addEventListener("keydown", onKey);
    return () => {
      t.removeEventListener("scroll", onScroll);
      t.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (timer.current) clearInterval(timer.current);
    if (playing) {
      const t = track.current;
      timer.current = setInterval(() => {
        if (t && !t.matches(":hover")) go(idx() + 1);
      }, 4500);
    }
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [playing]);

  return (
    <section aria-labelledby="car-h" className="band" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="car-head reveal">
          <div className="sec-head" style={{ marginBottom: 0 }}>
            <span className="eyebrow">Walk through</span>
            <h2 id="car-h">
              Every photo taken <em>here</em>.
            </h2>
          </div>
          <div className="car-ctrls">
            <button type="button" id="carPrev" aria-label="Previous photo" onClick={() => go(idx() - 1)}>
              <ArrowLeft />
            </button>
            <button type="button" id="carPause" aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying((p) => !p)}>
              <svg viewBox="0 0 24 24" fill="currentColor" id="pauseIco">
                {playing ? (
                  <>
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </>
                ) : (
                  <path d="M7 5l12 7-12 7z" />
                )}
              </svg>
            </button>
            <button type="button" id="carNext" aria-label="Next photo" onClick={() => go(idx() + 1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
        <div className="track" id="track" tabIndex={0} aria-label="Photos of the hospital" ref={track}>
          {SLIDES.map((s, i) => (
            <figure className={`slide${i === cur ? " cur" : ""}`} key={s.src}>
              <div className="ph">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={s.alt} loading="lazy" {...imgDims(s.src)} {...(s.pos ? { style: { objectPosition: s.pos } } : {})} />
              </div>
              <figcaption>
                <b>{String(i + 1).padStart(2, "0")}</b>
                {s.cap}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="dots" id="dots">
          {SLIDES.map((s, i) => (
            <button key={s.src} type="button" aria-label={`Photo ${i + 1}`} aria-current={i === cur || undefined} onClick={() => go(i)}></button>
          ))}
        </div>
        <p className="real-note">Every photo on this website was taken at Healing Touch Hospital.</p>
      </div>
    </section>
  );
}
