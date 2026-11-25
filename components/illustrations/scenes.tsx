// Generated from resources/preview/ compiled HTML (the approved design).
// .ln strokes draw themselves via the .draw line-draw CSS; .fl fills fade in.
import type { JSX } from "react";
import { SITE } from "@/lib/site-config";

export type SceneKey =
  | "pin"
  | "stetho"
  | "preg"
  | "gall"
  | "book"
  | "building"
  | "both";

export const SCENE_KEYS = ["pin", "stetho", "preg", "gall", "book", "building", "both"] as const;

const LABELS: Record<SceneKey, string> = {
  "pin": "Map pin and route",
  "stetho": "Stethoscope",
  "preg": "Pregnancy across three trimesters",
  "gall": "The liver, gallbladder and bile duct",
  "book": "Open book",
  "building": "Line drawing of Healing Touch Hospital",
  "both": "The two units: digestive system and women's health",
};

const INNER: Record<SceneKey, JSX.Element> = {
  "pin": <>
      
        <circle className="fl" cx="200" cy="200" r="170" fill="#F3ECDD"/>
        <path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M60 300 C120 300 120 240 180 240 C240 240 250 300 330 280" strokeDasharray="1" />
        <path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M90 140 L310 140 M90 200 L310 200 M150 90 L150 330 M250 90 L250 330"  />
        <path className="fl" d="M200 90 C232 90 252 112 252 140 C252 176 200 230 200 230 C200 230 148 176 148 140 C148 112 168 90 200 90Z" fill="#A8480A"/>
        <circle className="fl" cx="200" cy="140" r="18" fill="#FBF7EF"/>
        <path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M200 90 C232 90 252 112 252 140 C252 176 200 230 200 230 C200 230 148 176 148 140 C148 112 168 90 200 90Z"/>
        <circle className="fl" cx="60" cy="300" r="8" fill="#0A7CC2"/>
       
    </>,
  "stetho": <>
      
        <circle className="fl" cx="200" cy="200" r="170" fill="#F3ECDD"/>
        <path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M130 90 C120 150 140 200 200 210 C260 200 280 150 270 90" />
        <path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M200 210 L200 260 C200 320 280 330 290 270" />
        <circle className="fl" cx="290" cy="250" r="26" fill="#0A7CC2"/><circle className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" cx="290" cy="250" r="26" /><circle className="fl" cx="290" cy="250" r="10" fill="#F6EFE2"/>
        <circle className="fl" cx="130" cy="86" r="8" fill="#E67817"/><circle className="fl" cx="270" cy="86" r="8" fill="#E67817"/>
        <path className="ln" pathLength="1" fill="none" stroke="#A8480A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" d="M60 300 L100 300 L112 270 L126 330 L140 285 L150 300 L190 300"/>
       
    </>,
  "preg": <>
      
        <circle className="fl" cx="200" cy="200" r="170" fill="#F3ECDD"/>
        <g style={{ "--d": ".0" }}><path className="fl" d="M80 120 C96 120 100 140 94 150 C104 160 104 200 98 230 L90 290 L70 290 L72 230 C62 200 60 160 70 150 C64 140 66 120 80 120Z" fill="#F7D9C2"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M80 120 C96 120 100 140 94 150 C104 160 104 200 98 230 L90 290 M70 290 L72 230 C62 200 60 160 70 150 C64 140 66 120 80 120Z"/></g>
        <g style={{ "--d": ".3" }}><path className="fl" d="M200 110 C216 110 220 130 214 140 C236 160 240 200 220 230 L214 290 L190 290 L192 230 C180 200 180 160 190 140 C184 130 186 110 200 110Z" fill="#F7D9C2"/><circle className="fl" cx="212" cy="196" r="16" fill="#F2A25C" opacity=".8"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M200 110 C216 110 220 130 214 140 C236 160 240 200 220 230 L214 290 M190 290 L192 230 C180 200 180 160 190 140 C184 130 186 110 200 110Z"/></g>
        <g style={{ "--d": ".6" }}><path className="fl" d="M320 100 C336 100 340 120 334 130 C366 150 372 210 340 236 L334 290 L310 290 L312 236 C300 200 300 150 310 130 C304 120 306 100 320 100Z" fill="#F7D9C2"/><circle className="fl" cx="338" cy="190" r="26" fill="#F2A25C" opacity=".8"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M320 100 C336 100 340 120 334 130 C366 150 372 210 340 236 L334 290 M310 290 L312 236 C300 200 300 150 310 130 C304 120 306 100 320 100Z"/></g>
        <g className="fl" fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#A8480A" textAnchor="middle"><text x="84" y="318">WEEKS 1 TO 12</text><text x="204" y="318">13 TO 27</text><text x="324" y="318">28 TO 40</text></g>
        <path className="ln" pathLength="1" fill="none" stroke="#A8480A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" d="M60 330 L350 330"/>
       
    </>,
  "gall": <>
      
        <circle className="fl" cx="200" cy="200" r="170" fill="#F3ECDD"/>
        <path className="fl" d="M70 150 C110 90 280 80 330 130 C350 170 300 210 230 220 C170 228 130 230 100 210 C76 194 62 170 70 150Z" fill="#F2A25C"/>
        <path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M70 150 C110 90 280 80 330 130 C350 170 300 210 230 220 C170 228 130 230 100 210 C76 194 62 170 70 150Z" />
        <path className="fl" d="M196 214 C186 240 186 270 202 286 C218 300 238 284 232 262 C228 244 216 226 212 214Z" fill="#49AE6E"/>
        <path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M196 214 C186 240 186 270 202 286 C218 300 238 284 232 262 C228 244 216 226 212 214" />
        <circle className="fl" cx="208" cy="268" r="6" fill="#F6C200"/><circle className="fl" cx="218" cy="256" r="4.5" fill="#F6C200"/><circle className="fl" cx="200" cy="254" r="3.5" fill="#F6C200"/>
        <path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M226 222 C240 250 250 280 246 330"  />
        <path className="ln" pathLength="1" fill="none" stroke="#A8480A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" d="M300 120 L336 92"/><g className="fl"><rect x="300" y="74" width="62" height="22" rx="11" fill="#fff" stroke="#E2D8C6"/><text x="331" y="89" fontSize="11" textAnchor="middle" fontFamily="Figtree, sans-serif" fill="#14283A">Liver</text></g>
        <path className="ln" pathLength="1" fill="none" stroke="#A8480A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" d="M186 276 L120 312"/><g className="fl"><rect x="40" y="302" width="92" height="22" rx="11" fill="#fff" stroke="#E2D8C6"/><text x="86" y="317" fontSize="11" textAnchor="middle" fontFamily="Figtree, sans-serif" fill="#14283A">Gallbladder</text></g>
        <path className="ln" pathLength="1" fill="none" stroke="#A8480A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" d="M250 310 L300 330"/><g className="fl"><rect x="290" y="322" width="80" height="22" rx="11" fill="#fff" stroke="#E2D8C6"/><text x="330" y="337" fontSize="11" textAnchor="middle" fontFamily="Figtree, sans-serif" fill="#14283A">Bile duct</text></g>
       
    </>,
  "book": <>
      
        <circle className="fl" cx="200" cy="200" r="170" fill="#F3ECDD"/>
        <path className="fl" d="M80 130 C130 112 170 116 200 140 L200 300 C170 278 130 276 80 292Z" fill="#FFFFFF"/><path className="fl" d="M320 130 C270 112 230 116 200 140 L200 300 C230 278 270 276 320 292Z" fill="#FFFFFF"/>
        <path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M80 130 C130 112 170 116 200 140 L200 300 C170 278 130 276 80 292Z M320 130 C270 112 230 116 200 140 L200 300 C230 278 270 276 320 292Z"/>
        <path className="ln" pathLength="1" fill="none" stroke="#A8480A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" d="M100 160 C130 150 160 152 182 166 M100 190 C130 180 160 182 182 196 M100 220 C130 210 160 212 182 226 M218 166 C240 152 270 150 300 160 M218 196 C240 182 270 180 300 190"/>
        <path className="fl" d="M236 210 C250 222 280 222 294 210 C292 236 272 250 265 250 C258 250 238 236 236 210Z" fill="#49AE6E"/>
        <circle className="fl" cx="140" cy="250" r="14" fill="#F2A25C"/><circle className="fl" cx="160" cy="244" r="7" fill="#F6C200"/>
       
    </>,
  "building": <>
      
        <circle className="fl" cx="200" cy="210" r="170" fill="#F3ECDD"/>
        <rect className="fl" x="80" y="120" width="240" height="200" rx="6" fill="#FBF7EF"/>
        <path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M80 320 L80 120 L320 120 L320 320"/>
        <path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M60 320 L340 320"/>
        <path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M80 104 L320 104 L320 120 M80 104 L80 120" />
        <rect className="fl" x="100" y="136" width="58" height="62" rx="2" fill="#0A7CC2" opacity=".55"/><rect className="fl" x="172" y="136" width="56" height="62" rx="2" fill="#0A7CC2" opacity=".55"/><rect className="fl" x="242" y="136" width="58" height="62" rx="2" fill="#0A7CC2" opacity=".55"/>
        <path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M100 136 h58 v62 h-58z M172 136 h56 v62 h-56z M242 136 h58 v62 h-58z"/>
        <path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M129 136 v62 M200 136 v62 M271 136 v62" />
        <rect className="fl" x="150" y="212" width="160" height="34" rx="3" fill="#14283A"/>
        <rect className="fl" x="92" y="214" width="52" height="16" rx="2" fill="#0A7CC2"/>
        <path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M180 262 L180 320 M220 262 L220 320 M180 262 L220 262"/>
        <path className="ln" pathLength="1" fill="none" stroke="#A8480A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" d="M100 262 L100 320 M120 262 L120 320 M280 262 L280 320 M300 262 L300 320"/>
        <path className="ln" pathLength="1" fill="none" stroke="#A8480A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" d="M40 320 C60 300 66 290 70 270 M360 320 C340 300 336 290 330 270"/>
        <circle className="fl" cx="70" cy="262" r="14" fill="#49AE6E" opacity=".7"/><circle className="fl" cx="330" cy="262" r="14" fill="#49AE6E" opacity=".7"/>
        <g className="fl"><rect x="214" y="80" width="44" height="18" rx="9" fill="#FFFFFF" stroke="#E2D8C6"/><text x="236" y="93" fontSize="10" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fill="#A8480A">{SITE.founded.year}</text></g>
       
    </>,
  "both": <>
      
        <circle className="fl" cx="200" cy="200" r="170" fill="#F3ECDD"/>
        <g transform="translate(40 70) scale(1.6)"><path className="fl" d="M24 40 C36 26 66 26 74 40 C76 56 60 66 44 66 C32 66 22 56 24 40Z" fill="#F2A25C"/><ellipse className="fl" cx="46" cy="68" rx="7" ry="11" fill="#49AE6E" transform="rotate(-20 46 68)"/><path className="ln" style={{ "--d": "0" }} pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M24 40 C36 26 66 26 74 40 C76 56 60 66 44 66 C32 66 22 56 24 40Z"/><path className="ln" style={{ "--d": "0" }} pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M52 58 C56 66 58 74 56 82"/><circle className="fl" cx="47" cy="70" r="2.4" fill="#F6C200"/><circle className="fl" cx="43" cy="64" r="1.8" fill="#F6C200"/></g>
        <g transform="translate(200 150) scale(1.6)"><path className="fl" d="M38 30 C38 24 62 24 62 30 C64 46 58 56 54 60 L54 74 L46 74 L46 60 C42 56 36 46 38 30Z" fill="#E9A0A6"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M38 30 C30 26 24 30 20 34 M62 30 C70 26 76 30 80 34"/><ellipse className="fl" cx="18" cy="37" rx="6" ry="5" fill="#F2A25C"/><ellipse className="fl" cx="82" cy="37" rx="6" ry="5" fill="#F2A25C"/><path className="ln" pathLength="1" fill="none" stroke="#14283A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" d="M38 30 C38 24 62 24 62 30 C64 46 58 56 54 60 L54 74 M46 74 L46 60 C42 56 36 46 38 30Z"/></g>
        <path className="ln" pathLength="1" fill="none" stroke="#A8480A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" d="M120 300 C160 340 240 340 280 300"/>
        <circle className="fl" cx="200" cy="84" r="10" fill="#F6C200"/>
       
    </>,
};

/** Large line-draw scene (400 x 400) for heroes and explainers. */
export function Scene({ name, className }: { name: SceneKey; className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className ? className + " draw" : "draw"} role="img" aria-label={LABELS[name]}>
      {INNER[name]}
    </svg>
  );
}
