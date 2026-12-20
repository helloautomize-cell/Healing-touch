"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SITE } from "@/lib/site-config";
import { CONSENT_KEY, getConsent, setConsent, clearGaCookies } from "@/lib/consent";

declare global {
  interface Window {
    __gaLoaded?: boolean;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function loadGA(id: string) {
  if (!id || window.__gaLoaded) return;
  window.__gaLoaded = true;
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function (..._args: unknown[]) {
    // gtag.js only reads Arguments objects, not arrays.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  // Consent Mode v2: ad signals always denied, analytics only after consent.
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", id, { anonymize_ip: true });
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const c = getConsent();
    if (c === "yes") loadGA(SITE.gaId);
    const show = () => {
      setVisible(true);
      requestAnimationFrame(() => setOn(true));
    };
    // Mount when the main thread is idle so the banner's re-render never
    // competes with the LCP paint on weak CPUs.
    const ric = (
      window as Window & {
        requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      }
    );
    let idleId: number | null = null;
    let t: ReturnType<typeof setTimeout> | null = null;
    if (c !== "yes" && c !== "no") {
      if (ric.requestIdleCallback) idleId = ric.requestIdleCallback(show, { timeout: 4500 });
      else t = setTimeout(show, 2500);
    }
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("[data-cookie-settings]")) show();
    };
    document.addEventListener("click", onClick);
    return () => {
      if (idleId !== null) ric.cancelIdleCallback?.(idleId);
      if (t) clearTimeout(t);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const answer = (v: "yes" | "no") => {
    setConsent(v);
    setOn(false);
    setTimeout(() => setVisible(false), 300);
    if (v === "yes") loadGA(SITE.gaId);
    else if (window.__gaLoaded) {
      clearGaCookies();
      location.reload();
    }
  };

  return (
    <div className={`cookie${on ? " on" : ""}`} id="cookie" role="dialog" aria-modal="false" aria-labelledby="cookie-h" hidden={!visible}>
      <div className="cookie-in">
        <div>
          <b id="cookie-h">Can we count visits?</b>
          <p>
            We would like to use Google Analytics to see which pages help patients. It stores no
            name or phone number. The site works the same either way.{" "}
            <Link href="/privacy-policy/#cookies">Privacy policy</Link>
          </p>
        </div>
        <div className="cookie-btns">
          <button type="button" className="btn" data-consent="no" onClick={() => answer("no")}>
            Only necessary
          </button>
          <button type="button" className="btn primary" data-consent="yes" onClick={() => answer("yes")}>
            Allow analytics
          </button>
        </div>
      </div>
    </div>
  );
}

export { CONSENT_KEY };
