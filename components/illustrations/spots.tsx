// Generated from resources/preview/ compiled HTML (the approved design).
// .ln strokes draw themselves via the .draw line-draw CSS; .fl fills fade in.
import type { JSX } from "react";

export type SpotKey =
  | "gall"
  | "hernia"
  | "piles"
  | "scope"
  | "appendix"
  | "complex"
  | "thyroid"
  | "preg"
  | "heart"
  | "baby"
  | "gyn"
  | "fert";

export const SPOT_KEYS = ["gall", "hernia", "piles", "scope", "appendix", "complex", "thyroid", "preg", "heart", "baby", "gyn", "fert"] as const;

const INNER: Record<SpotKey, JSX.Element> = {
  "gall": <><circle className="fl" cx="50" cy="50" r="46" fill="#F3ECDD"/><path className="fl" d="M24 40 C36 26 66 26 74 40 C76 56 60 66 44 66 C32 66 22 56 24 40Z" fill="#F2A25C"/><ellipse className="fl" cx="46" cy="68" rx="7" ry="11" fill="#49AE6E" transform="rotate(-20 46 68)"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M24 40 C36 26 66 26 74 40 C76 56 60 66 44 66 C32 66 22 56 24 40Z"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M52 58 C56 66 58 74 56 82"/><circle className="fl" cx="47" cy="70" r="2.4" fill="#F6C200"/><circle className="fl" cx="43" cy="64" r="1.8" fill="#F6C200"/></>,
  "hernia": <><circle className="fl" cx="50" cy="50" r="46" fill="#F3ECDD"/><path className="fl" d="M30 20 C26 40 26 62 34 80 L66 80 C74 62 74 40 70 20Z" fill="#F7D9C2"/><circle className="fl" cx="62" cy="62" r="9" fill="#E9A0A6"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M30 20 C26 40 26 62 34 80 M70 20 C74 40 74 62 66 80"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M54 56 L70 56 M54 62 L70 62 M54 68 L70 68 M56 52 L56 72 M62 52 L62 72 M68 52 L68 72"  /></>,
  "piles": <><circle className="fl" cx="50" cy="50" r="46" fill="#F3ECDD"/><path className="fl" d="M28 28 C28 18 72 18 72 28 L72 52 C72 62 60 62 56 66 L56 82 L44 82 L44 66 C40 62 28 62 28 52Z" fill="#E9A0A6"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M28 28 C28 18 72 18 72 28 L72 52 C72 62 60 62 56 66 L56 82 M44 82 L44 66 C40 62 28 62 28 52Z"/><circle className="fl" cx="44" cy="74" r="3" fill="#A40200"/><circle className="fl" cx="56" cy="76" r="3" fill="#A40200"/></>,
  "scope": <><circle className="fl" cx="50" cy="50" r="46" fill="#F3ECDD"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M20 78 C20 60 40 60 40 44 C40 28 62 26 68 36 C74 46 66 54 74 60"/><rect className="fl" x="70" y="56" width="14" height="10" rx="3" fill="#0A7CC2"/><circle className="fl" cx="84" cy="61" r="3" fill="#F6C200"/><path className="ln" pathLength="1" fill="none" stroke="#A8480A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" d="M88 54 L94 50 M88 68 L94 72"/></>,
  "appendix": <><circle className="fl" cx="50" cy="50" r="46" fill="#F3ECDD"/><path className="fl" d="M30 24 C50 18 72 26 74 44 C76 60 62 66 50 62 C42 72 40 80 44 86 L38 86 C32 78 36 66 32 58 C24 48 22 32 30 24Z" fill="#E9A0A6"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M30 24 C50 18 72 26 74 44 C76 60 62 66 50 62 C42 72 40 80 44 86"/><circle className="fl" cx="42" cy="80" r="4" fill="#A40200"/></>,
  "complex": <><circle className="fl" cx="50" cy="50" r="46" fill="#F3ECDD"/><path className="fl" d="M22 36 C34 22 64 22 72 34 C74 50 58 58 42 58 C30 58 20 50 22 36Z" fill="#F2A25C"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M46 56 L46 70 M46 70 L36 82 M46 70 L58 80 M58 80 L66 74"/><circle className="fl" cx="66" cy="74" r="5" fill="#F6C200"/><path className="ln" pathLength="1" fill="none" stroke="#A8480A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" d="M60 20 L78 12 M74 24 L86 20"/></>,
  "thyroid": <><circle className="fl" cx="50" cy="50" r="46" fill="#F3ECDD"/><path className="fl" d="M30 44 C30 30 46 32 48 44 L52 44 C54 32 70 30 70 44 C70 62 54 62 52 54 L48 54 C46 62 30 62 30 44Z" fill="#B57CC0"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M30 44 C30 30 46 32 48 44 L52 44 C54 32 70 30 70 44 C70 62 54 62 52 54 L48 54 C46 62 30 62 30 44Z"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M50 16 L50 30 M50 62 L50 84" /></>,
  "preg": <><circle className="fl" cx="50" cy="50" r="46" fill="#F3ECDD"/><path className="fl" d="M44 18 C54 18 56 30 52 36 C66 42 72 56 66 70 C62 78 52 82 42 82 L40 82 C42 66 34 56 36 44 C30 40 34 18 44 18Z" fill="#F7D9C2"/><circle className="fl" cx="56" cy="60" r="11" fill="#F2A25C" opacity=".75"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M44 18 C54 18 56 30 52 36 C66 42 72 56 66 70 C62 78 52 82 42 82"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M52 58 C54 54 60 54 60 60 C60 64 55 66 52 63"/></>,
  "heart": <><circle className="fl" cx="50" cy="50" r="46" fill="#F3ECDD"/><path className="fl" d="M50 78 C24 60 20 44 28 34 C36 24 48 28 50 38 C52 28 64 24 72 34 C80 44 76 60 50 78Z" fill="#F2A25C"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M50 78 C24 60 20 44 28 34 C36 24 48 28 50 38 C52 28 64 24 72 34 C80 44 76 60 50 78Z"/></>,
  "baby": <><circle className="fl" cx="50" cy="50" r="46" fill="#F3ECDD"/><circle className="fl" cx="50" cy="40" r="14" fill="#F7D9C2"/><path className="fl" d="M30 74 C30 58 70 58 70 74 L70 80 L30 80Z" fill="#9ED3B4"/><circle className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" cx="50" cy="40" r="14"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M30 80 L30 74 C30 58 70 58 70 74 L70 80"/><path className="ln" pathLength="1" fill="none" stroke="#A8480A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" d="M44 42 C46 45 54 45 56 42"/></>,
  "gyn": <><circle className="fl" cx="50" cy="50" r="46" fill="#F3ECDD"/><path className="fl" d="M38 30 C38 24 62 24 62 30 C64 46 58 56 54 60 L54 74 L46 74 L46 60 C42 56 36 46 38 30Z" fill="#E9A0A6"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M38 30 C30 26 24 30 20 34 M62 30 C70 26 76 30 80 34"/><ellipse className="fl" cx="18" cy="37" rx="6" ry="5" fill="#F2A25C"/><ellipse className="fl" cx="82" cy="37" rx="6" ry="5" fill="#F2A25C"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M38 30 C38 24 62 24 62 30 C64 46 58 56 54 60 L54 74 M46 74 L46 60 C42 56 36 46 38 30Z"/></>,
  "fert": <><circle className="fl" cx="50" cy="50" r="46" fill="#F3ECDD"/><circle className="fl" cx="42" cy="50" r="20" fill="#F7D9C2"/><circle className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" cx="42" cy="50" r="20"/><circle className="fl" cx="42" cy="50" r="7" fill="#F2A25C"/><path className="ln" pathLength="1" fill="none" stroke="#A8480A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" d="M90 40 C80 44 74 40 66 46"/><circle className="fl" cx="64" cy="47" r="3" fill="#0A7CC2"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M30 22 L34 28 M54 22 L50 28" /></>,
};

/** Small service icon in a paper-2 circle. `cls` picks the layout size (spot | mi). */
export function Spot({ k, cls = "spot", draw = true }: { k: SpotKey; cls?: string; draw?: boolean }) {
  return (
    <svg className={cls + (draw ? " draw" : "")} data-k={k} viewBox="0 0 100 100" aria-hidden="true">
      {INNER[k]}
    </svg>
  );
}
