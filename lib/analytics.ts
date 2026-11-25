// GA4 event helper (kit Part 9.1). No-ops until consent loads gtag; never send
// field values, PII or health data. Query strings are stripped except utm_*.
export function track(event: string, params: Record<string, string | number> = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", event, params);
  }
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}
