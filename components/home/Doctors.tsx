import { SITE, DOCTORS_FACTS, experienceLines } from "@/lib/site-config";
import { doctorUrl } from "@/lib/whatsapp";
import { imgDims } from "@/lib/img-dims";
import { Arrow, QuoteMark } from "@/components/ui/icons";
import { Rule } from "@/components/ui/icons";

const SPREADS = [
  {
    n: "01",
    unit: "Gut unit",
    dc: "#0A7CC2",
    soft: "#E3EEF7",
    img: "/images/doctors/dr-kanwal-jeet-singh.jpg",
    name: "Dr. Kanwal Jeet Singh",
    title: <>Dr. Kanwal Jeet <em>Singh</em>.</>,
    role: DOCTORS_FACTS[0].role,
    quote: <>He lives on the hospital premises, so he is close by when a patient needs him.</>,
    focus: [
      { n: "01", t: "Gallbladder and bile duct", href: "/services/gallbladder-stones/" },
      { n: "02", t: "Hernia repair", href: "/services/hernia-repair/" },
      { n: "03", t: "Endoscopy, colonoscopy and ERCP", href: "/services/endoscopy-colonoscopy-ercp/" },
      { n: "04", t: "GI cancer and repeat surgery", href: "/services/gi-cancer-surgery/" },
    ],
    spec: [
      ["Qualification", <>{DOCTORS_FACTS[0].qualifications[0]}</>],
      ["Experience", <>{experienceLines(DOCTORS_FACTS[0]).join(" · ")}</>],
      ["Registration", <>PMC No. {DOCTORS_FACTS[0].registration}</>],
      ["Languages", <>Punjabi, Hindi, English</>],
    ],
    path: [
      ["1994", "Ludhiana · Gold medal"],
      ["1995", "Chandigarh · GMCH"],
      ["1997", "Lucknow · SGPGIMS fellowship"],
      ["2000s", "Jalandhar · Head, GI surgery"],
      [String(SITE.founded.year), "Healing Touch"],
    ],
    profile: "/doctors/dr-kanwal-jeet-singh/",
    ask: "Dr. Kanwal",
  },
  {
    n: "02",
    unit: "Women's unit",
    dc: "#8E2077",
    soft: "#F3E4EF",
    img: "/images/doctors/dr-nivedita-singh.jpg",
    name: "Dr. Nivedita Singh",
    title: <>Dr. Nivedita <em>Singh</em>.</>,
    role: DOCTORS_FACTS[1].role.replace(/\.$/, ", and director of Healing Touch Hospital."),
    quote: <>She is in the hospital round the clock for women in labour.</>,
    focus: [
      { n: "01", t: "Pregnancy and delivery", href: "/services/pregnancy-care/" },
      { n: "02", t: "Painless delivery", href: "/services/pregnancy-care/#painless" },
      { n: "03", t: "Fibroids, cysts and gynae surgery", href: "/services/fibroids-cysts-gynae-surgery/" },
      { n: "04", t: "Help to conceive", href: "/services/help-to-conceive/" },
    ],
    spec: [
      ["Qualification", <>{DOCTORS_FACTS[1].qualifications.join(" · ")}</>],
      ["Experience", <>{experienceLines(DOCTORS_FACTS[1]).join(" · ")}</>],
      ["Registration", <>PMC No. {DOCTORS_FACTS[1].registration}</>],
      ["Languages", <>Punjabi, Hindi, English</>],
    ],
    path: [
      ["1996", "Chandigarh · MBBS"],
      ["2001", "Rohtak · MD"],
      [`Before ${SITE.founded.year}`, "Consultant and head of unit"],
      [String(SITE.founded.year), "Healing Touch"],
      ["Today", "Pregnancy, gynae surgery, fertility"],
    ],
    profile: "/doctors/dr-nivedita-singh/",
    ask: "Dr. Nivedita",
    flip: true,
  },
];

export default function Doctors() {
  return (
    <section id="doctors">
      <div className="wrap">
        <div className="sec-head reveal rule-draw">
          <span className="eyebrow">Your doctors</span>
          <h2>
            Two specialists. <em>One</em> roof.
          </h2>
          <Rule />
          <p className="lede">You see the same senior doctor at every visit, from the first conversation to the last check-up.</p>
        </div>
        <div className="dr3-list">
          {SPREADS.map((d) => (
            <article key={d.name} className={`dr3${d.flip ? " flip" : ""}`} style={{ ["--dc" as string]: d.dc, ["--soft" as string]: d.soft }}>
              <div className="dr3-media">
                <span className="dr3-block" aria-hidden="true"></span>
                <div className="dr3-img para">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={d.img} alt={d.name} loading="lazy" {...imgDims(d.img)} />
                  
                </div>
                <div className="dr3-card">
                  <small>{d.unit}</small>
                  <b>{d.name}</b>
                  <span>
                    <i></i>At Healing Touch since {SITE.founded.year}
                  </span>
                </div>
                <span className="dr3-big" aria-hidden="true">
                  {d.n}
                </span>
              </div>
              <div className="dr3-body">
                <span className="dr3-eyebrow">
                  {d.n} · {d.unit}
                </span>
                <h3 className="dr3-name">{d.title}</h3>
                <p className="dr3-role">{d.role}</p>
                <blockquote className="dr3-q">
                  <QuoteMark />
                  {d.quote}
                </blockquote>
                <div className="dr3-cols">
                  <div className="dr3-focus">
                    <h4 className="dr3-sub">Sees patients for</h4>
                    <ol>
                      {d.focus.map((f, i) => (
                        <li key={f.n} style={{ ["--i" as string]: i }}>
                          <a href={f.href}>
                            <span className="n">{f.n}</span>
                            <span className="t">{f.t}</span>
                            <span className="ar" aria-hidden="true">
                              <Arrow />
                            </span>
                          </a>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="dr3-spec">
                    <h4 className="dr3-sub">At a glance</h4>
                    <dl>
                      {d.spec.map(([dt, dd], i) => (
                        <div key={i}>
                          <dt>{dt}</dt>
                          <dd>{dd}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
                <div className="dr3-path" aria-label="Career path">
                  <span className="dr3-line">
                    <i></i>
                  </span>
                  <ol>
                    {d.path.map(([b, s], k) => (
                      <li key={k} style={{ ["--k" as string]: k }}>
                        <b>{b}</b>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="dr3-cta">
                  <a className="btn primary" href={d.profile}>
                    Full profile{" "}
                    <span className="end">
                      <Arrow />
                    </span>
                  </a>
                  <a className="btn wa" target="_blank" rel="noopener" href={doctorUrl(d.name)}>
                    Ask {d.ask} on WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
