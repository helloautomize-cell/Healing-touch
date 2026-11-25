import type { Metadata } from "next";
import { SITE } from "@/lib/site-config";
import { bookUrl, whatsappUrl, askUrl } from "@/lib/whatsapp";
import Hero from "@/components/home/Hero";
import Story from "@/components/home/Story";
import Explainer from "@/components/home/Explainer";
import Services from "@/components/home/Services";
import Bento from "@/components/home/Bento";
import Doctors from "@/components/home/Doctors";
import { OptionRow, StepCard } from "@/components/home/Sections";
import StatusChip, { WeekChart } from "@/components/site/StatusChip";
import Breadcrumbs from "@/components/site/Breadcrumbs";
import LazyMap from "@/components/site/LazyMap";
import { Spot, CardIll, Scene, SPOT_KEYS, CARD_KEYS, SCENE_KEYS } from "@/components/illustrations";
import { Arrow, Phone, WhatsApp, Calendar, Rule } from "@/components/ui/icons";
import { Confirm } from "@/components/ui/Confirm";

export const metadata: Metadata = {
  title: "Styleguide (internal)",
  robots: { index: false, follow: false, nocache: true },
};

const TOKENS: [string, string, string][] = [
  ["Paper", "var(--paper)", "#FBF7EF"],
  ["Paper 2", "var(--paper-2)", "#F3ECDD"],
  ["Ink", "var(--ink)", "#14283A"],
  ["Ink 2", "var(--ink-2)", "#4A5866"],
  ["Line", "var(--line)", "#E2D8C6"],
  ["Accent", "var(--accent)", "#A8480A"],
  ["Accent soft", "var(--accent-soft)", "#F6E3D2"],
  ["Panel", "var(--panel)", "#0C3550"],
  ["Panel 2", "var(--panel-2)", "#123F5E"],
  ["Panel ink", "var(--panel-ink)", "#F6EFE2"],
  ["Panel accent", "var(--panel-accent)", "#F2A25C"],
  ["Alert", "var(--alert)", "#C0262D"],
  ["Success", "var(--success)", "#1E7A4C"],
  ["Cream", "var(--cream)", "#FDFBE8"],
  ["Confirm bg", "var(--confirm-bg)", "#FFF1A8"],
  ["Confirm ink", "var(--confirm-ink)", "#5B4A00"],
];

const UNIT: [string, string][] = [
  ["h-orange", "#E67817"],
  ["h-purple", "#8E2077"],
  ["h-yellow", "#F6C200"],
  ["h-blue", "#0A7CC2"],
  ["h-red", "#A40200"],
  ["h-green", "#49AE6E"],
];

function lum(hex: string) {
  const c = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(c.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const ratio = (a: string, b: string) => {
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

const CONTRASTS: [string, string, string, string][] = [
  ["Ink on paper", "#14283A", "#FBF7EF", "body text"],
  ["Ink 2 on paper", "#4A5866", "#FBF7EF", "secondary text"],
  ["Ink on paper 2", "#14283A", "#F3ECDD", "body on tint"],
  ["Ink 2 on paper 2", "#4A5866", "#F3ECDD", "secondary on tint"],
  ["Accent on paper", "#A8480A", "#FBF7EF", "links, labels"],
  ["Accent on paper 2", "#A8480A", "#F3ECDD", "labels on tint"],
  ["White on accent", "#FFFFFF", "#A8480A", "primary button"],
  ["Panel ink on panel", "#F6EFE2", "#0C3550", "dark panels"],
  ["Panel accent on panel", "#F2A25C", "#0C3550", "dark panel accents"],
  ["Ink on accent soft", "#14283A", "#F6E3D2", "chips, tags"],
  ["Alert on paper", "#C0262D", "#FBF7EF", "urgent text"],
  ["White on panel", "#FFFFFF", "#0C3550", "footer buttons"],
  ["Confirm ink on confirm bg", "#5B4A00", "#FFF1A8", "confirm chips"],
  ["White on h-purple", "#FFFFFF", "#8E2077", "women's unit"],
  ["White on h-blue", "#FFFFFF", "#0A7CC2", "gut unit"],
  ["Success on paper", "#1E7A4C", "#FBF7EF", "status text"],
];

function Specimen({
  n,
  eyebrow,
  title,
  note,
  children,
}: {
  n: string;
  eyebrow: string;
  title: React.ReactNode;
  note?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="band">
      <div className="wrap">
        <div className="sec-head reveal rule-draw">
          <span className="eyebrow">
            {n} · {eyebrow}
          </span>
          <h2>{title}</h2>
          <Rule />
          {note && (
            <p className="sg-note" style={{ marginTop: 12, maxWidth: "70ch" }}>
              {note}
            </p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

function Live({ n, label, children }: { n: string; label: string; children: React.ReactNode }) {
  return (
    <>
      <div className="wrap" style={{ paddingTop: 40 }}>
        <span className="eyebrow">
          {n} · <em style={{ textTransform: "none", letterSpacing: 0 }}>{label}</em>
        </span>
      </div>
      {children}
    </>
  );
}

export default function Styleguide() {
  return (
    <>
      <section className="p-hero solo" style={{ paddingTop: 40 }}>
        <div className="wrap">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Styleguide" },
            ]}
          />
          <span className="eyebrow">Healing Touch · Internal</span>
          <h1 style={{ fontSize: "clamp(40px,5.4vw,72px)" }}>
            The styleguide, <em>living</em>.
          </h1>
          <p className="lede">
            Every colour, type role, button and section pattern on one page. Marked{" "}
            <code>noindex</code>; for the build team only. Yellow <Confirm /> chips mark
            client-confirmation items and never reach production.
          </p>
        </div>
      </section>

      <Specimen n="01" eyebrow="Colour" title={<>Warm paper, one <em>deep blue</em>.</>}>
        <div className="sg-swatch">
          {TOKENS.map(([name, varr, hex]) => (
            <div className="tile" key={name} style={{ padding: 14, gap: 8 }}>
              <span className="sg-chip" style={{ background: varr }}></span>
              <span className="sg-name">{name}</span>
              <span className="sg-hex">{hex}</span>
            </div>
          ))}
        </div>
        <h3 style={{ margin: "30px 0 14px" }}>The logo's six colours</h3>
        <p className="sg-note" style={{ marginBottom: 14 }}>
          Used only in the emblem, the signature rule, the spectrum strip, unit colours (gut{" "}
          <b style={{ color: "#0A7CC2" }}>blue</b>, women's <b style={{ color: "#8E2077" }}>purple</b>) and
          illustrations.
        </p>
        <div className="sg-swatch">
          {UNIT.map(([name, hex]) => (
            <div className="tile" key={name} style={{ padding: 14, gap: 8 }}>
              <span className="sg-chip" style={{ background: hex }}></span>
              <span className="sg-name">{name}</span>
              <span className="sg-hex">{hex}</span>
            </div>
          ))}
        </div>
      </Specimen>

      <Specimen
        n="02"
        eyebrow="Contrast"
        title={<>Every pair, <em>measured</em>.</>}
        note="WCAG 2.2 AA needs 4.5:1 for body text and 3:1 for large text. Ratios are computed live from the token values."
      >
        <table className="sg-table">
          <thead>
            <tr>
              <th>Pair</th>
              <th>Sample</th>
              <th>Ratio</th>
              <th>Use</th>
              <th>AA</th>
            </tr>
          </thead>
          <tbody>
            {CONTRASTS.map(([label, fg, bg, use]) => {
              const r = ratio(fg, bg);
              return (
                <tr key={label}>
                  <td>{label}</td>
                  <td>
                    <span
                      style={{
                        background: bg,
                        color: fg,
                        border: "1px solid var(--line)",
                        borderRadius: 8,
                        padding: "4px 12px",
                        display: "inline-block",
                      }}
                    >
                      The quick check
                    </span>
                  </td>
                  <td>{r.toFixed(2)}:1</td>
                  <td>{use}</td>
                  <td className={r >= 4.5 ? "sg-pass" : "sg-fail"}>
                    {r >= 4.5 ? "Pass" : r >= 3 ? "Large only" : "Fail"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Specimen>

      <Specimen
        n="03"
        eyebrow="Type"
        title={<>Four roles, every <em>size</em>.</>}
        note="Newsreader for headlines, Figtree for body, IBM Plex Mono for labels, Noto Sans Gurmukhi for Punjabi. Body minimum 17px; the A+ switch lifts it to 19px."
      >
        <div className="sg-type">
          <div className="sg-role">
            <p>Display · Newsreader 400/500 + italic accent</p>
            <h1 style={{ marginBottom: 14 }}>
              H1 · A careful <em>hospital</em>.
            </h1>
            <h2 style={{ marginBottom: 14 }}>
              H2 · Two specialists. <em>One</em> roof.
            </h2>
            <h3>
              H3 · Gallstones, <em>explained</em>.
            </h3>
          </div>
          <div className="sg-role">
            <p>Body · Figtree 17px</p>
            <p className="lede" style={{ marginBottom: 14 }}>
              Lede · Healing Touch is a hospital in {SITE.address.area}, Jalandhar. The same senior
              doctor sees you at every visit.
            </p>
            <p style={{ marginBottom: 14 }}>
              Body · Most people arrive with a symptom, a folder of reports and a worry. Before any
              test or operation, we sit with all three.
            </p>
            <p style={{ fontSize: 14.5, color: "var(--ink-2)" }}>
              Small · Example only. Every option is written down before you choose.
            </p>
          </div>
          <div className="sg-role">
            <p>Label · IBM Plex Mono, uppercase</p>
            <span className="eyebrow" style={{ marginBottom: 10 }}>
              Gut unit · Dr. Kanwal Jeet Singh
            </span>
            <br />
            <span
              style={{
                fontFamily: "var(--label)",
                fontSize: 12,
                letterSpacing: ".14em",
                color: "var(--accent)",
              }}
            >
              STEP 01 · MON TO SAT · 10 AM
            </span>
          </div>
          <div className="sg-role">
            <p>Gurmukhi · Noto Sans Gurmukhi (PC&amp;PNDT notice)</p>
            <p lang="pa" className="pa" style={{ fontFamily: "var(--gurmukhi)", fontSize: "1.05rem" }}>
              ਇਸ ਕੇਂਦਰ ਵਿੱਚ ਭਰੂਣ ਦੇ ਲਿੰਗ ਦੀ ਜਾਂਚ ਅਤੇ ਚੋਣ ਨਹੀਂ ਕੀਤੀ ਜਾਂਦੀ। ਇਹ PC&amp;PNDT ਐਕਟ, 1994 ਅਧੀਨ ਸਜ਼ਾਯੋਗ ਅਪਰਾਧ ਹੈ।
            </p>
          </div>
        </div>
      </Specimen>

      <Specimen
        n="04"
        eyebrow="Buttons"
        title={<>Four actions, one <em>voice</em>.</>}
        note="All booking goes to WhatsApp. Tap targets are at least 48px."
      >
        <div className="hero-ctas" style={{ flexWrap: "wrap" }}>
          <a className="btn primary" href={bookUrl("Styleguide")} target="_blank" rel="noopener">
            Book a consultation{" "}
            <span className="end">
              <Arrow />
            </span>
          </a>
          <a className="btn" href={`tel:${SITE.phones[0].tel}`}>
            <Phone />
            Call the hospital
          </a>
          <a
            className="btn wa"
            href={whatsappUrl("Hello, I have a question about Healing Touch Hospital.")}
            target="_blank"
            rel="noopener"
          >
            WhatsApp us
          </a>
          <a className="btn wa small" href={askUrl("the styleguide")} target="_blank" rel="noopener">
            Ask about this
          </a>
        </div>
      </Specimen>

      <Specimen
        n="05"
        eyebrow="Illustrations"
        title={<>Line-drawn, never <em>stock</em>.</>}
        note="Every spot icon, labelled service card and scene is a typed React component generated from the approved artwork. Strokes draw in (.ln), fills fade (.fl); motion is transform, opacity and dash-offset only."
      >
        <h3 style={{ marginBottom: 14 }}>Spots · 100 × 100</h3>
        <div className="sg-swatch" style={{ marginBottom: 34 }}>
          {SPOT_KEYS.map((k) => (
            <div className="tile" key={k} style={{ padding: 14, gap: 8, alignItems: "center" }}>
              <Spot k={k} draw={false} />
              <span className="sg-name">{k}</span>
            </div>
          ))}
        </div>
        <h3 style={{ marginBottom: 14 }}>Cards · 320 × 220</h3>
        <div className="sg-swatch" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", marginBottom: 34 }}>
          {CARD_KEYS.map((k) => (
            <div className="tile" key={k} style={{ padding: 14, gap: 8 }}>
              <CardIll k={k} />
              <span className="sg-name">{k}</span>
            </div>
          ))}
        </div>
        <h3 style={{ marginBottom: 14 }}>Scenes · 400 × 400</h3>
        <div className="sg-swatch" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))" }}>
          {SCENE_KEYS.map((k) => (
            <div className="tile" key={k} style={{ padding: 14, gap: 8 }}>
              <Scene name={k} />
              <span className="sg-name">{k}</span>
            </div>
          ))}
        </div>
      </Specimen>

      <Live n="06" label="Home hero · rotating shots, status chip, CTAs">
        <Hero />
      </Live>

      <Live n="07" label="Explainer · the deep-blue signature panel">
        <Explainer />
      </Live>

      <Live n="08" label="Consultation story · pinned scroll sequence">
        <Story />
      </Live>

      <Live n="09" label="Concern finder · select, sticky card and accordion">
        <Services />
      </Live>

      <Specimen
        n="10"
        eyebrow="Service page"
        title={<>Option row and <em>step card</em>.</>}
        note="The option row lays treatments side by side with who they suit, what they involve and the recovery. The timeline is used for preparation and recovery steps."
      >
        <div style={{ display: "grid", gap: 34 }}>
          <div>
            <h3 style={{ marginBottom: 16 }}>Option row</h3>
            <OptionRow />
          </div>
          <div>
            <h3 style={{ marginBottom: 16 }}>Step card</h3>
            <div className="prose">
              <StepCard />
            </div>
          </div>
        </div>
      </Specimen>

      <Live n="11" label="Doctor spread · equal weight, unit colours">
        <Doctors />
      </Live>

      <Live n="12" label="Hospital bento · photos, hours, options, years">
        <Bento />
      </Live>

      <Specimen
        n="13"
        eyebrow="Hours"
        title={<>The week at a <em>glance</em>.</>}
        note="Bars fill all 24 hours, every day. The chip is live: it reads the clock in Asia/Kolkata."
      >
        <div style={{ display: "grid", gap: 22, maxWidth: 560 }}>
          <StatusChip long />
          <div className="tile" style={{ padding: 22 }}>
            <WeekChart />
          </div>
        </div>
      </Specimen>

      <Specimen
        n="14"
        eyebrow="Map"
        title={<>No third-party code until <em>asked</em>.</>}
        note="The Google map iframe loads only on request. Until the embed URL is confirmed, the chip opens Maps in a new tab."
      >
        <LazyMap />
      </Specimen>

      <Specimen
        n="15"
        eyebrow="Mobile bar"
        title={<>Book, call, <em>message</em>.</>}
        note="The fixed bar appears below 1024px with safe-area padding. Shown here inside a phone frame at any viewport."
      >
        <div className="phone-mock">
          <div className="screen">
            <span className="eyebrow">Healing Touch</span>
            <h3 style={{ fontSize: 26 }}>
              Gut surgery and women's care, <em>plainly</em> explained.
            </h3>
            <p className="sg-note">The live bar sits at the bottom of the viewport on small screens.</p>
          </div>
          <nav className="mbar" aria-label="Quick actions (preview)">
            <a href={bookUrl("Styleguide")} target="_blank" rel="noopener">
              <Calendar />
              Book
            </a>
            <a href={`tel:${SITE.phones[0].tel}`}>
              <Phone />
              Call
            </a>
            <a
              href={whatsappUrl("Hello, I have a question about Healing Touch Hospital.")}
              target="_blank"
              rel="noopener"
            >
              <WhatsApp />
              WhatsApp
            </a>
          </nav>
        </div>
      </Specimen>

      <Specimen
        n="16"
        eyebrow="Consent"
        title={<>Analytics only after <em>yes</em>.</>}
        note="The cookie banner (bottom of this screen) offers Allow analytics, Only necessary, and reopens from Cookie settings in the footer. GA4 loads only after consent; withdrawing clears _ga* cookies."
      />
    </>
  );
}
