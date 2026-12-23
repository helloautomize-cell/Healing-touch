"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site-config";
import { HERO_SRC, HERO_SRCSET, HERO_SIZES } from "@/lib/hero-image";
import { bookUrl } from "@/lib/whatsapp";
import { Arrow, Phone } from "@/components/ui/icons";
import StatusChip from "@/components/site/StatusChip";

const SHOTS = [
  {
    src: "/images/doctors/doctors-corridor.jpg",
    alt: "Dr. Kanwaljeet Singh and Dr. Nivedita Singh standing together in a hospital corridor",
    cap: "Your doctors",
    pos: "62% 30%",
    label: "Photo 1, both doctors",
  },
  {
    src: "/images/doctors/doctors-desk.jpg",
    alt: "Dr. Nivedita Singh and Dr. Kanwaljeet Singh reviewing a file together at a desk",
    cap: "Reviewing a case together",
    pos: "58% 35%",
    label: "Photo 2, doctors at a desk",
  },
  {
    src: "/images/clinic/building-front.jpg",
    alt: "The front of Healing Touch Hospital with its signboard, Golden Avenue, Urban Estate, Jalandhar",
    cap: "The building, Golden Avenue",
    pos: "50% 30%",
    label: "Photo 3, the building",
  },
];

export default function Hero() {
  const [cur, setCur] = useState(0);
  const [slidesReady, setSlidesReady] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const n = SHOTS.length;

  useEffect(() => {
    const t = setTimeout(() => setSlidesReady(true), 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!slidesReady || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer.current = setInterval(() => setCur((c) => (c + 1) % n), 6500);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [n, slidesReady]);

  const pick = (i: number) => {
    setSlidesReady(true);
    setCur(i);
    if (timer.current) {
      clearInterval(timer.current);
      timer.current = setInterval(() => setCur((c) => (c + 1) % n), 6500);
    }
  };

  return (
    <section className="hero" id="hero" aria-label="Introduction">
      <div className="hero-media" id="heroMedia">
        {SHOTS.map((s, i) => (
          <figure key={s.src} className={i === cur ? "on" : ""} data-cap={s.cap}>
            {i === 0 ? (
              // LCP still: static pre-encoded AVIF, no /_next/image latency.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={HERO_SRC}
                srcSet={HERO_SRCSET}
                sizes={HERO_SIZES}
                fetchPriority="high"
                decoding="async"
                alt={s.alt}
                style={{ objectPosition: s.pos }}
              />
            ) : slidesReady ? (
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="(min-width: 900px) 55vw, 100vw"
                quality={70}
                loading="lazy"
                style={{ objectPosition: s.pos }}
              />
            ) : null}
            <figcaption className="sr">{s.cap}</figcaption>
          </figure>
        ))}
      </div>
      <div className="hero-veil"></div>
      <div className="hero-grain"></div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">Gastro surgery and women's health · Jalandhar</span>
          <h1>
            Gut surgery and women's care, <em>plainly</em> explained.
          </h1>
          <p className="lede">
            Healing Touch is a hospital in {SITE.address.area}, Jalandhar. Dr. Kanwaljeet Singh, MS Gold Medalist (General Surgery), 3 Yr. Fellowship Gastrointestinal & Laparoscopic Surgery, SGPGIMS Lucknow,
            Senior Consultant Gastrointestinal, Laparoscopic, General & Abdominal Cancer Surgeon, and Dr. Nivedita
            Singh, an obstetrician and gynaecologist, have looked after patients here since{" "}
            {SITE.founded.year}.
          </p>
          <div className="hero-ctas">
            <a className="btn primary" href={bookUrl()} target="_blank" rel="noopener">
              Book a consultation{" "}
              <span className="end">
                <Arrow />
              </span>
            </a>
            <a className="btn" href={`tel:${SITE.phones[0].tel}`}>
              <Phone />
              Call the hospital
            </a>
          </div>
          <StatusChip long id="status" />
        </div>
      </div>
      <div className="wrap hero-foot">
        <div>
          <small>Since</small>
          <b>May {SITE.founded.year}</b> in Jalandhar
        </div>
        <div>
          <small>Two units</small>
          <b>Gut surgery</b> and <b>women's health</b>
        </div>
        <div className="hf-docs">
          <small>Your doctors</small>MS Gold Medalist (General Surgery) · MD
        </div>
        <div className="hero-foot-side">
          <div className="shot" id="shot">
            <span className="n" id="shotN">
              {String(cur + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
            <span className="lbl" id="shotCap">
              {SHOTS[cur].cap}
            </span>
            <span className="segs" role="group" aria-label="Hero photos">
              {SHOTS.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  aria-label={s.label}
                  className={i === cur ? "on" : ""}
                  onClick={() => pick(i)}
                >
                  <i></i>
                </button>
              ))}
            </span>
          </div>
          <a className="cue" href="#why">
            Scroll <span></span>
          </a>
        </div>
      </div>
    </section>
  );
}
