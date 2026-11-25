import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site-config";
import { bookUrl } from "@/lib/whatsapp";
import { Arrow, Phone } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="p-hero solo">
      <div className="wrap" style={{ textAlign: "center", justifyItems: "center" }}>
        <span className="eyebrow">404</span>
        <h1 style={{ fontSize: "clamp(40px,5.4vw,72px)" }}>
          This page took a <em>wrong</em> turn.
        </h1>
        <p className="lede" style={{ marginTop: 18 }}>
          The link may be old or mistyped. Everything else is exactly where you left it.
        </p>
        <div className="hero-ctas" style={{ marginTop: 26 }}>
          <Link className="btn primary" href="/">
            Back to the home page{" "}
            <span className="end">
              <Arrow />
            </span>
          </Link>
          <a className="btn" href={`tel:${SITE.phones[0].tel}`}>
            <Phone />
            Call the hospital
          </a>
          <a className="btn wa" href={bookUrl()} target="_blank" rel="noopener">
            Book on WhatsApp
          </a>
        </div>
        <nav aria-label="Main services" style={{ marginTop: 34, display: "flex", flexWrap: "wrap", gap: "8px 22px", justifyContent: "center" }}>
          {[
            ["/services/gallbladder-stones/", "Gallbladder"],
            ["/services/hernia-repair/", "Hernia repair"],
            ["/services/endoscopy-colonoscopy-ercp/", "Endoscopy and ERCP"],
            ["/services/pregnancy-care/", "Pregnancy and delivery"],
            ["/services/fibroids-cysts-gynae-surgery/", "Fibroids and cysts"],
            ["/doctors/", "Meet the doctors"],
          ].map(([href, label]) => (
            <Link className="link" href={href} key={href} style={{ fontWeight: 600 }}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
