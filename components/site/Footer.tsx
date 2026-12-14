import Link from "next/link";
import { SITE, PCPNDT, mapsUrl } from "@/lib/site-config";
import { Confirm } from "@/components/ui/Confirm";
import { InstagramChip } from "@/components/ui/Instagram";

export default function Footer() {
  const y = new Date().getFullYear();
  return (
    <footer className="site">
      <div className="wrap">
        <p className="f-quote">
          &quot;I treat, <em>He</em> cures.&quot; The words on our logo since {SITE.founded.year}.
        </p>
        <div className="f-grid">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="f-emb" src="/images/brand/logo-emblem.svg" alt="Healing Touch Hospital emblem" width={1192} height={1516} />
            <p>
              {SITE.address.lines.map((l, i) => (
                <span key={i}>
                  {l}
                  <br />
                </span>
              ))}
              {SITE.address.pin ?? <Confirm>PIN</Confirm>}
            </p>
            <p style={{ marginTop: 10 }}>
              {SITE.phones.map((p) => (
                <span key={p.tel}>
                  <a href={`tel:${p.tel}`}>{p.label}</a>
                  <br />
                </span>
              ))}
            </p>
            <p style={{ marginTop: 10 }}>
              <a href={`mailto:${SITE.email.display}`}>{SITE.email.display}</a>{" "}
              {SITE.email.confirm ? <Confirm>email</Confirm> : null}
            </p>
            <InstagramChip />
          </div>
          <div>
            <h3>Gut unit</h3>
            <ul>
              <li><Link href="/services/gallbladder-stones/">Gallbladder and bile duct</Link></li>
              <li><Link href="/services/hernia-repair/">Hernia repair</Link></li>
              <li><Link href="/services/piles-fissure-fistula/">Piles, fissure, fistula</Link></li>
              <li><Link href="/services/endoscopy-colonoscopy-ercp/">Endoscopy and ERCP</Link></li>
              <li><Link href="/services/appendix-surgery/">Appendix</Link></li>
              <li><Link href="/services/gi-cancer-surgery/">GI cancer surgery</Link></li>
              <li><Link href="/services/thyroid-breast-surgery/">Thyroid and breast</Link></li>
            </ul>
          </div>
          <div>
            <h3>Women&apos;s unit</h3>
            <ul>
              <li><Link href="/services/pregnancy-care/">Pregnancy and delivery</Link></li>
              <li><Link href="/services/pregnancy-care/#painless">Painless delivery</Link></li>
              <li><Link href="/services/high-risk-pregnancy/">High-risk pregnancy</Link></li>
              <li><Link href="/services/fibroids-cysts-gynae-surgery/">Fibroids and cysts</Link></li>
              <li><Link href="/services/help-to-conceive/">Fertility</Link></li>
            </ul>
          </div>
          <div>
            <h3>Patients</h3>
            <ul>
              <li><Link href="/contact/">Plan your visit</Link></li>
              <li><Link href="/doctors/">Doctors</Link></li>
              <li><Link href="/guides/">Patient guides</Link></li>
              <li>
                <a href={mapsUrl("search")} target="_blank" rel="noopener">
                  See us on Google Maps
                </a>
              </li>
              <li><Link href="/patient-rights/">Patient rights</Link></li>
              <li><Link href="/appointments-cancellations/">Appointments and refunds</Link></li>
            </ul>
            <h3 style={{ marginTop: 28 }}>Legal</h3>
            <ul>
              <li><Link href="/privacy-policy/">Privacy policy</Link></li>
              <li><Link href="/terms-of-use/">Terms of use</Link></li>
              <li><Link href="/medical-disclaimer/">Medical disclaimer</Link></li>
              <li><Link href="/editorial-policy/">Editorial policy</Link></li>
              <li><Link href="/accessibility/">Accessibility</Link></li>
              <li>
                <button type="button" className="f-linkbtn" data-cookie-settings>
                  Cookie settings
                </button>
              </li>
            </ul>
          </div>
        </div>
        <p className="f-areas">
          Serving Jalandhar and patients travelling in from across{" "}
          {SITE.areasServed.states.join(", ")}.{" "}
          <Link href="/outside-jalandhar/">Coming from outside Jalandhar?</Link>
        </p>
        <div className="pcpndt">
          <span>
            {PCPNDT.en} <Confirm>PC&amp;PNDT reg. no.</Confirm>
          </span>
          <span className="pa" lang="pa">
            {PCPNDT.pa} <Confirm>translation</Confirm>
          </span>
        </div>
        <div className="f-bottom">
          <span>
            © {y} {SITE.name}, Jalandhar. Information on this site is for education and does not
            replace a consultation.
          </span>
          <span className="credit">
            Powered by&nbsp;
            <a href={SITE.agency.url} target="_blank" rel="noopener">
              {SITE.agency.name}
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
