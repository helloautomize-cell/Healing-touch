"use client";

import { useEffect, useRef, useState } from "react";
import { SITE, mapsUrl } from "@/lib/site-config";
import { Confirm } from "@/components/ui/Confirm";
import { track } from "@/lib/analytics";

/** Drawn-map SVG used as the cover art (same as the preview). */
function MapArt() {
  return (
    <svg viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="600" height="420" fill="#F3ECDD" />
      <g stroke="#FBF7EF" strokeWidth="18" fill="none" strokeLinecap="round">
        <path d="M-20 300 L640 220" />
        <path d="M180 -20 L250 460" />
        <path d="M420 -20 L380 460" />
      </g>
      <g stroke="#FBF7EF" strokeWidth="8" fill="none">
        <path d="M-20 120 L640 90" />
        <path d="M60 -20 L110 460" />
        <path d="M520 -20 L560 460" />
        <path d="M-20 380 L640 350" />
      </g>
      <rect x="270" y="120" width="90" height="60" rx="10" fill="#E2D8C6" />
      <g transform="translate(300 170)">
        <path d="M0 -46 C-22 -46 -34 -30 -34 -14 C-34 10 0 36 0 36 C0 36 34 10 34 -14 C34 -30 22 -46 0 -46 Z" fill="#A8480A" />
        <circle cx="0" cy="-14" r="11" fill="#FBF7EF" />
      </g>
    </svg>
  );
}

/**
 * The Google Maps embed loads on scroll (IntersectionObserver, 300px margin)
 * or immediately on click/Enter (kit Part 4.2). While the embed URL is
 * unconfirmed, the placeholder links out to Google Maps instead.
 */
export default function LazyMap() {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const embed = SITE.mapEmbedUrl;
  const load = () =>
    setLoaded((v) => {
      if (!v) track("map_load", { placement: "visit" });
      return true;
    });

  useEffect(() => {
    const el = ref.current;
    if (!el || !embed || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          load();
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [embed]);

  if (loaded && embed) {
    return (
      <div className="map reveal" style={{ border: "1px solid var(--line)" }}>
        <iframe
          title="Map to Healing Touch Hospital, Jalandhar"
          src={embed}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
        ></iframe>
      </div>
    );
  }
  return (
    <div
      ref={ref}
      className="map reveal lazymap"
      role="img"
      aria-label="Map placeholder. The Google map loads as you scroll."
    >
      <MapArt />
      <div className="ph">
        <b>{SITE.name}</b>
        <span style={{ color: "var(--ink-2)" }}>Map loads as you scroll.</span>
        {embed ? (
          <button
            type="button"
            className="link"
            style={{ background: "none", border: 0, cursor: "pointer", font: "inherit", padding: 0 }}
            onClick={load}
          >
            Load Google Maps
          </button>
        ) : (
          <a className="link" href={mapsUrl("search")} target="_blank" rel="noopener">
            Get directions
          </a>
        )}
        {!embed && <Confirm>embed URL</Confirm>}
        <noscript>
          <a className="link" href={mapsUrl("search")} target="_blank" rel="noopener">
            Open in Google Maps
          </a>
        </noscript>
      </div>
    </div>
  );
}
