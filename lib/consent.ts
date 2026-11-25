// Consent store (kit M6, Consent Mode v2). "ht-consent" = "yes" | "no" | null.
// GA4 loads only after "Allow analytics"; withdrawing clears _ga* cookies.
export const CONSENT_KEY = "ht-consent";

export type Consent = "yes" | "no" | null;

export function getConsent(): Consent {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "yes" || v === "no" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(v: "yes" | "no") {
  try {
    localStorage.setItem(CONSENT_KEY, v);
  } catch {
    /* private mode */
  }
}

export function clearGaCookies() {
  if (typeof document === "undefined") return;
  document.cookie.split(";").forEach((c) => {
    const n = c.split("=")[0].trim();
    if (/^_ga/.test(n)) {
      document.cookie = `${n}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
      document.cookie = `${n}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=.${location.hostname}`;
    }
  });
}
