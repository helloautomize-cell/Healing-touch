// Per-page JSON-LD graphs (one @graph per page, stable @ids). Missing or
// [CONFIRM] facts are omitted per the S5 policy — never empty strings.
import type { Graph } from "schema-dts";
import { SITE, DOCTORS_FACTS, OPD_HOURS, experienceLines } from "@/lib/site-config";
import { allContent, getContent, plainBody, type ContentPage } from "@/lib/content";
import { abs, SITE_URL } from "./url";

type Node = Record<string, unknown>;
export type Crumb = { label: string; href?: string };

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function websiteNode(): Node {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE.name,
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function organizationNode(): Node {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE.name,
    url: SITE_URL,
    logo: abs("/images/brand/logo-emblem.svg"),
    founder: DOCTORS_FACTS.map((d) => ({ "@id": `${SITE_URL}/${d.id}` })),
  };
}

function addressNode() {
  return {
    "@type": "PostalAddress",
    streetAddress: SITE.address.lines.join(" ").replace(/,$/, ""),
    addressLocality: SITE.city,
    addressRegion: "Punjab",
    ...(SITE.address.pin ? { postalCode: SITE.address.pin } : {}),
    addressCountry: "IN",
  };
}

function geoNode() {
  return {
    "@type": "GeoCoordinates",
    latitude: SITE.geo.lat,
    longitude: SITE.geo.lng,
  };
}

function openingHours() {
  const spec = Object.entries(OPD_HOURS)
    .filter(([, spans]) => spans.length)
    .map(([day, spans]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAY_NAMES[Number(day)],
      opens: spans.map(([o]) => `${String(o).padStart(2, "0")}:00`),
      closes: spans.map(([, c]) => (c === 24 ? "23:59" : `${String(c).padStart(2, "0")}:00`)),
    }));
  return spec.length ? { openingHoursSpecification: spec } : {};
}

/** Hours shown on each doctor's own page: the hospital is open 24 hours, every day. */
function doctorOpeningHours(): Node {
  return {
    openingHoursSpecification: [0, 1, 2, 3, 4, 5, 6].map((day) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: DAY_NAMES[day],
      opens: "00:00",
      closes: "23:59",
    })),
  };
}

export function clinicNode(full = false): Node {
  const hours = openingHours();
  const base: Node = {
    "@type": "Hospital",
    "@id": `${SITE_URL}/#clinic`,
    name: SITE.name,
    url: SITE_URL,
    image: abs("/images/clinic/building-front.jpg"),
    address: addressNode(),
    telephone: SITE.phones[0].tel,
    geo: geoNode(),
    ...hours,
    ...(SITE.priceLevel ? { priceRange: SITE.priceLevel } : {}),
    foundingDate: `${SITE.founded.year}-${String(SITE.founded.month).padStart(2, "0")}`,
    medicalSpecialty: ["Surgical", "Gastroenterologic", "Obstetric", "Gynecologic"],
    contactPoint: SITE.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.tel,
      contactType: "appointments",
      areaServed: "IN",
      availableLanguage: SITE.languages,
      ...(hours.openingHoursSpecification
        ? { hoursAvailable: hours.openingHoursSpecification }
        : {}),
    })),
    areaServed: [
      ...SITE.areasServed.cities.map((c) => ({
        "@type": "City",
        name: c,
        containedInPlace: {
          "@type": "State",
          name: "Punjab",
          containedInPlace: {
            "@type": "Country",
            name: SITE.areasServed.country.name,
            identifier: SITE.areasServed.country.code,
          },
        },
      })),
      ...SITE.areasServed.states.map((s) => ({
        "@type": "State",
        name: s,
        containedInPlace: {
          "@type": "Country",
          name: SITE.areasServed.country.name,
          identifier: SITE.areasServed.country.code,
        },
      })),
    ],
    ...(SITE.profiles.googleMaps ? { hasMap: SITE.profiles.googleMaps } : {}),
    ...(SITE.profiles.googleMaps
      ? { sameAs: [SITE.profiles.googleMaps, SITE.profiles.practo, SITE.profiles.justdial].filter(Boolean) }
      : {}),
  };
  if (full) {
    // Both units sit inside the hospital: same address, phone, hours and geo.
    const unit = (id: string, name: string, specialty: string[], img: string, doc: string, page: string): Node => ({
      "@type": "MedicalClinic",
      "@id": `${SITE_URL}/#${id}`,
      name: `${name}, ${SITE.name}`,
      url: abs(page),
      image: abs(img),
      telephone: SITE.phones[0].tel,
      address: addressNode(),
      geo: geoNode(),
      ...hours,
      ...(SITE.priceLevel ? { priceRange: SITE.priceLevel } : {}),
      medicalSpecialty: specialty,
      parentOrganization: { "@id": `${SITE_URL}/#clinic` },
      employee: { "@id": `${SITE_URL}/#${doc}` },
    });
    base.department = [
      unit("gut-unit", "Gut unit", ["Surgical", "Gastroenterologic"], "/images/clinic/endoscopy-tower.jpg", "dr-kanwal-jeet-singh", "/doctors/dr-kanwal-jeet-singh/"),
      unit("womens-unit", "Women's unit", ["Obstetric", "Gynecologic"], "/images/clinic/newborn-warmer-2.jpg", "dr-nivedita-singh", "/doctors/dr-nivedita-singh/"),
    ];
  }
  return base;
}

export function physicianStub(slug: string): Node {
  const d = DOCTORS_FACTS.find((x) => x.slug === slug);
  if (!d) return {};
  return {
    "@type": ["Physician", "Person"],
    "@id": `${SITE_URL}/#${d.slug}`,
    name: d.name,
    url: abs(`/doctors/${d.slug}/`),
    image: abs(`/images/doctors/${d.slug}-portrait.jpg`),
    medicalSpecialty: d.specialtySchema,
    address: addressNode(),
    telephone: SITE.phones[0].tel,
    geo: geoNode(),
    ...(SITE.priceLevel ? { priceRange: SITE.priceLevel } : {}),
    worksFor: { "@id": `${SITE_URL}/#clinic` },
  };
}

function physicianFull(slug: string): Node {
  const d = DOCTORS_FACTS.find((x) => x.slug === slug);
  if (!d) return {};
  const creds: Node[] = d.qualifications.map((q) => ({
    "@type": "EducationalOccupationalCredential",
    credentialCategory: /^Fellowship/.test(q) ? "certificate" : "degree",
    name: q,
  }));
  if (d.registration) {
    creds.push({
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "registration",
      name: `Punjab Medical Council registration ${d.registration}`,
    });
  }
  return {
    ...physicianStub(slug),
    description: `${d.role} ${experienceLines(d).join("; ")}.`,
    ...doctorOpeningHours(),
    knowsAbout: d.knowsAbout,
    knowsLanguage: d.languages,
    hasCredential: creds,
    ...(d.qualifications.some((q) => /gold medal/.test(q))
      ? { award: d.qualifications.filter((q) => /gold medal/.test(q)).map((q) => `Gold medal: ${q.replace(/, gold medal/, "")}`) }
      : {}),
    alumniOf: d.alumniOf.map((a) => ({ "@type": "CollegeOrUniversity", name: a })),
    ...(d.registration ? { identifier: d.registration } : {}),
    hospitalAffiliation: { "@id": `${SITE_URL}/#clinic` },
    availableService: d.knowsAbout.map((k) => ({ "@type": "MedicalProcedure", name: k })),
  };
}

function webPageNode(page: ContentPage, type = "WebPage", crumbs?: Crumb[]): Node {
  const n: Node = {
    "@type": type,
    "@id": `${abs(page.fm.url)}#webpage`,
    url: abs(page.fm.url),
    name: page.fm.title.replace(/\s*\|.*$/, "").trim(),
    description: page.fm.description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    inLanguage: "en-IN",
  };
  if (crumbs?.length) n.breadcrumb = { "@id": `${abs(page.fm.url)}#breadcrumb` };
  return n;
}

function breadcrumbNode(page: ContentPage, crumbs: Crumb[]): Node {
  return {
    "@type": "BreadcrumbList",
    "@id": `${abs(page.fm.url)}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      item: c.href ? abs(c.href) : abs(page.fm.url),
    })),
  };
}

const CONFIRM_RE = /\[\s*CONFIRM|\{\{\s*TODO/i;
const clean = (s: string | undefined) => (s && !CONFIRM_RE.test(s) ? s : undefined);

function faqNode(page: ContentPage): Node | null {
  if (!page.fm.faqs?.length) return null;
  const items = page.fm.faqs
    .filter((f) => !CONFIRM_RE.test(f.q) && !CONFIRM_RE.test(f.a))
    .map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    }));
  return items.length
    ? { "@type": "FAQPage", "@id": `${abs(page.fm.url)}#faq`, mainEntity: items }
    : null;
}

function reviewerOf(page: ContentPage): Node | null {
  const name = clean(page.fm.reviewer);
  if (!name) return null;
  const d = DOCTORS_FACTS.find((x) => x.name === name);
  return d ? { "@id": `${SITE_URL}/#${d.slug}` } : null;
}

/** What each medical page is about, using the exact words on the page. */
const SUBJECTS: Record<string, { type: "MedicalCondition" | "MedicalProcedure"; name: string }> = {
  "gallbladder-stones": { type: "MedicalCondition", name: "Gallstones" },
  "hernia-repair": { type: "MedicalCondition", name: "Hernia" },
  "piles-fissure-fistula": { type: "MedicalCondition", name: "Piles, fissure and fistula" },
  "gi-cancer-surgery": { type: "MedicalCondition", name: "GI cancer" },
  "appendix-surgery": { type: "MedicalCondition", name: "Appendicitis" },
  "thyroid-breast-surgery": { type: "MedicalCondition", name: "Thyroid swellings and breast lumps" },
  "endoscopy-colonoscopy-ercp": { type: "MedicalProcedure", name: "Endoscopy, colonoscopy and ERCP" },
  "pregnancy-care": { type: "MedicalCondition", name: "Pregnancy" },
  "high-risk-pregnancy": { type: "MedicalCondition", name: "High-risk pregnancy" },
  "help-to-conceive": { type: "MedicalCondition", name: "Infertility" },
  "fibroids-cysts-gynae-surgery": { type: "MedicalCondition", name: "Fibroids, ovarian cysts and prolapse" },
  "gallstones-guide": { type: "MedicalCondition", name: "Gallstones" },
};

/** Local word, only when it is actually written on the page (S5: schema matches the page). */
function localWordOnPage(page: ContentPage): string | undefined {
  const w = SITE.localWords[page.slug];
  return w && page.body.toLowerCase().includes(w.toLowerCase()) ? w : undefined;
}

function medicalWebPage(page: ContentPage, crumbs?: Crumb[]): Node {
  const subj = SUBJECTS[page.slug];
  const aboutId =
    subj?.type === "MedicalProcedure"
      ? `${abs(page.fm.url)}#procedure`
      : `${abs(page.fm.url)}#condition`;
  const n: Node = {
    ...webPageNode(page, "MedicalWebPage", crumbs),
    about: { "@id": aboutId },
    mainEntity: { "@id": aboutId },
    audience: { "@type": "Patient" },
    specialty: page.fm.group.includes("Women")
      ? ["Obstetric", "Gynecologic"]
      : ["Surgical", "Gastroenterologic"],
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
  const rev = reviewerOf(page);
  if (rev) n.reviewedBy = rev;
  const lr = clean(page.fm.lastReviewed);
  if (lr) n.lastReviewed = lr;
  return n;
}

/** The MedicalCondition/MedicalProcedure a service or guide page is about. */
function subjectNode(page: ContentPage): Node | null {
  const subj = SUBJECTS[page.slug];
  if (!subj) return null;
  if (subj.type === "MedicalProcedure") return null; // the #procedure node covers it
  const local = localWordOnPage(page);
  return {
    "@type": "MedicalCondition",
    "@id": `${abs(page.fm.url)}#condition`,
    name: subj.name,
    ...(local ? { alternateName: local } : {}),
  };
}

function hubChildren(slug: string): { name: string; url: string }[] {
  const title = (p: ContentPage) => p.fm.title.replace(/\s*\|.*$/, "").trim();
  const all = allContent();
  if (slug === "doctors")
    return all
      .filter((p) => p.slug.startsWith("dr-"))
      .map((p) => ({ name: title(p), url: abs(p.fm.url) }));
  if (slug === "services")
    return all
      .filter((p) => /service$/.test(p.fm.group))
      .map((p) => ({ name: title(p), url: abs(p.fm.url) }));
  if (slug === "health-library")
    return all
      .filter((p) => p.fm.url.startsWith("/guides/"))
      .map((p) => ({ name: title(p), url: abs(p.fm.url) }));
  return [];
}

function itemListNode(page: ContentPage): Node | null {
  const items = hubChildren(page.slug);
  if (!items.length) return null;
  return {
    "@type": "ItemList",
    "@id": `${abs(page.fm.url)}#list`,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: it.url,
    })),
  };
}

/** Sources listed in the page's own "## References" section -> `citation`. */
function referencesOf(page: ContentPage): string[] {
  const m = page.body.split(/^##\s+References\s*$/m);
  if (m.length < 2) return [];
  const after = m[1].split(/^##\s/m)[0];
  return after
    .split("\n")
    .map((l) => l.replace(/^[-*]\s+/, "").trim())
    .filter((l) => l.length > 12 && !CONFIRM_RE.test(l));
}

const GUIDE_KEYWORDS: Record<string, string[]> = {
  "gallstones-guide": ["gallstones", "gallbladder", "keyhole surgery", "ERCP", "bile duct"],
};

function articleNode(page: ContentPage): Node {
  const words = plainBody(page).split(/\s+/).filter(Boolean).length;
  const kw = (GUIDE_KEYWORDS[page.slug] ?? []).filter((k) =>
    page.body.toLowerCase().includes(k.toLowerCase()),
  );
  const refs = referencesOf(page);
  const n: Node = {
    "@type": "Article",
    "@id": `${abs(page.fm.url)}#article`,
    headline: page.fm.title.replace(/\s*\|.*$/, "").trim(),
    description: page.fm.description,
    image: abs("/images/services/gallstone-model.jpg"),
    wordCount: words,
    articleSection: "Patient guides",
    ...(kw.length ? { keywords: kw.join(", ") } : {}),
    ...(refs.length ? { citation: refs } : {}),
    author: reviewerOf(page) ?? { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    mainEntityOfPage: { "@id": `${abs(page.fm.url)}#webpage` },
    inLanguage: "en-IN",
  };
  const rev = reviewerOf(page);
  if (rev) n.reviewedBy = rev;
  return n;
}

function graph(...nodes: (Node | null | undefined)[]): string {
  const doc = {
    "@context": "https://schema.org",
    "@graph": nodes.filter(Boolean),
  } as unknown as Graph;
  return JSON.stringify(doc);
}

/** One JSON-LD string per page, called from the generated page wrappers. */
export function pageJsonLd(slug: string, crumbs?: Crumb[]): string {
  let page: ContentPage | undefined;
  try {
    page = getContent(slug);
  } catch {
    return "";
  }
  const crumbsNodes = crumbs?.length ? [breadcrumbNode(page, crumbs)] : [];
  const clinic = clinicNode();
  const stubs = DOCTORS_FACTS.map((d) => physicianStub(d.slug));
  const group = page.fm.group;

  if (slug === "index") {
    return graph(
      webPageNode(page),
      clinicNode(true),
      ...DOCTORS_FACTS.map((d) => physicianFull(d.slug)),
      faqNode(page),
    );
  }
  if (slug === "contact") {
    return graph(webPageNode(page, "ContactPage", crumbs), clinicNode(true), faqNode(page), ...crumbsNodes);
  }
  if (group === "Gut unit service" || group === "Women's unit service") {
    const owner = page.fm.group.includes("Women")
      ? "dr-nivedita-singh"
      : "dr-kanwal-jeet-singh";
    return graph(
      medicalWebPage(page, crumbs),
      subjectNode(page),
      {
        "@type": "MedicalProcedure",
        "@id": `${abs(page.fm.url)}#procedure`,
        name: page.fm.title.replace(/\s*\|.*$/, "").trim(),
        procedureType: "https://schema.org/SurgicalProcedure",
        provider: { "@id": `${SITE_URL}/#clinic` },
      },
      physicianStub(owner),
      clinic,
      faqNode(page),
      ...crumbsNodes,
    );
  }
  if (slug.startsWith("dr-")) {
    return graph(
      { ...webPageNode(page, "ProfilePage", crumbs), mainEntity: { "@id": `${SITE_URL}/#${slug}` } },
      physicianFull(slug),
      clinic,
      faqNode(page),
      ...crumbsNodes,
    );
  }
  if (slug === "doctors" || slug === "services" || slug === "health-library") {
    return graph(
      { ...webPageNode(page, "CollectionPage", crumbs), mainEntity: { "@id": `${abs(page.fm.url)}#list` } },
      itemListNode(page),
      ...stubs,
      clinic,
      faqNode(page),
      ...crumbsNodes,
    );
  }
  if (slug === "gallstones-guide") {
    return graph(
      medicalWebPage(page, crumbs),
      subjectNode(page),
      articleNode(page),
      ...stubs,
      clinic,
      faqNode(page),
      ...crumbsNodes,
    );
  }
  return graph(webPageNode(page, "WebPage", crumbs), clinic, ...stubs, faqNode(page), ...crumbsNodes);
}
