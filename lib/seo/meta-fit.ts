// Metadata fit helpers (S6.10): titles at most 60 chars including the "| Brand"
// suffix, descriptions 120 to 160 chars trimmed at a sentence boundary.

const SUFFIX_RE = /\s*\|\s*[^|]+$/;

/** Picks the longest candidate that fits 60 chars; otherwise trims the base
 *  at a word boundary while keeping the "| Brand" suffix intact. */
export function seoTitle(base: string, ...fallbacks: string[]): string {
  for (const t of [base, ...fallbacks]) {
    const s = t.trim();
    if (s && s.length <= 60) return s;
  }
  const suffix = base.match(SUFFIX_RE)?.[0] ?? "";
  const room = Math.max(0, 60 - suffix.length);
  const head = base.replace(SUFFIX_RE, "").slice(0, room);
  const cut = head.lastIndexOf(" ");
  // never end on a dangling ":" "," "&" or dash
  const out = (cut > 20 ? head.slice(0, cut) : head).trimEnd().replace(/[\s:;,&\-–—]+$/, "");
  return out + suffix;
}

/** Trims at the last sentence end inside 160 chars; falls back to a word cut. */
export function fitDescription(d: string): string {
  const s = d.trim();
  if (s.length <= 160) return s;
  const cut = s.slice(0, 161);
  const dot = cut.lastIndexOf(".");
  if (dot >= 100) return cut.slice(0, dot + 1);
  const sp = cut.lastIndexOf(" ");
  return `${cut.slice(0, sp).trimEnd()}.`;
}
