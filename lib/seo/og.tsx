// Shared OG card renderer (S6.11): page title + brand, 1200x630, site palette.
// Used by the per-route opengraph-image.tsx files (converter) and app root.
import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const FONTS_DIR = join(process.cwd(), "lib/seo/fonts");
const display = readFileSync(join(FONTS_DIR, "Newsreader-Medium.ttf"));
const label = readFileSync(join(FONTS_DIR, "IBMPlexMono-Medium.ttf"));

const PAPER = "#FBF7EF";
const INK = "#14283A";
const INK2 = "#4A5866";
const LINE = "#E2D8C6";
const ACCENT = "#A8480A";
const RULE = ["#E67817", "#F6C200", "#0A7CC2", "#A40200", "#49AE6E", "#8E2077"];

export function ogImage(title: string, eyebrow = ""): ImageResponse {
  const size = title.length > 60 ? 64 : title.length > 40 ? 76 : 88;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: PAPER,
        padding: "56px 64px",
      }}
    >
      <div style={{ display: "flex" }}>
        {RULE.map((c) => (
          <div key={c} style={{ width: 72, height: 6, background: c }} />
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        {eyebrow ? (
          <div
            style={{
              fontFamily: "IBM Plex Mono",
              fontSize: 24,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: ACCENT,
            }}
          >
            {eyebrow}
          </div>
        ) : null}
        <div
          style={{
            fontFamily: "Newsreader",
            fontSize: size,
            lineHeight: 1.08,
            letterSpacing: "-0.018em",
            color: INK,
            maxWidth: 980,
          }}
        >
          {title}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: `1px solid ${LINE}`,
          paddingTop: 28,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ fontFamily: "Newsreader", fontSize: 34, color: INK }}>
            Healing Touch Hospital
          </div>
          <div style={{ fontFamily: "IBM Plex Mono", fontSize: 20, letterSpacing: "0.12em", textTransform: "uppercase", color: INK2 }}>
            Gastrosurgery &amp; Gynae · Jalandhar
          </div>
        </div>
        <div style={{ fontFamily: "IBM Plex Mono", fontSize: 20, color: INK2 }}>
          healingtouchhospital.in
        </div>
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Newsreader", data: display, weight: 500, style: "normal" },
        { name: "IBM Plex Mono", data: label, weight: 500, style: "normal" },
      ],
    },
  );
}
