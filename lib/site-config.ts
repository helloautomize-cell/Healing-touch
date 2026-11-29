// Single source for NAP, hours, phones, the WhatsApp number, email, maps and
// the agency credit. Never type the number into components (kit Part 9.1).

export const SITE = {
  name: "Healing Touch Hospital",
  shortName: "Healing Touch",
  tagline: "Gastrosurgery & Gynae Hospital",
  domain: "www.healingtouchhospital.in",
  url: "https://www.healingtouchhospital.in",
  city: "Jalandhar",
  address: {
    street: "1-B, Golden Avenue, Phase 2",
    streetLead: "1-B, Golden Avenue",
    streetPhase: "Phase 2",
    area: "Urban Estate Phase I",
    lines: ["1-B, Golden Avenue, Phase 2,", "near the petrol pump, Urban Estate Phase I,", "Jalandhar, Punjab"],
    pin: "144022",
    landmark: "Near the petrol pump, Urban Estate Phase I, next to Chopra Dry Cleaners.",
  },
  phones: [
    { label: "+91 84274 68855", tel: "+918427468855" },
    { label: "+91 98148 28536", tel: "+919814828536" },
  ],
  whatsapp: "918427468855", // international digits only, the ONE place it lives
  email: { display: "kanjeets@yahoo.com", confirm: false },
  founded: { year: 2011, month: 5 }, // May 2011
  mapsQuery: "Healing Touch Gastrosurgery & Gynaecology Hospital Jalandhar",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3406.99!2d75.5943093!3d31.299028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a5bb9d3e41c7f%3A0x10bdb79142987809!2sHealing%20Touch%20Gastrosurgery%20%26%20Gynaecology%20Hospital!5e0!3m2!1sen!2sin!4v1732434000000!5m2!1sen!2sin",
  // Official-format pb embed built from the verified GBP listing (share link below).
  legalLastUpdated: "November 2026",
  gaId: "", // [CONFIRM: real GA4 ID at launch]
  agency: {
    credit: "Powered by Automize Media Labs",
    name: "Automize Media Labs",
    url: "https://www.automizemedialabs.com/",
  },
  // S2 single-source fields (llms.txt, schema, sitemap read from here)
  geo: { lat: 31.299028, lng: 75.5943093 }, // verified GBP listing pin (mapEmbedUrl)
  languages: ["English", "Punjabi", "Hindi"],
  hoursDisplay: "Open 24 hours, every day.",
  // Confirmed catchment (old site + client-answers Q28): city + regions.
  // Specific towns are [CONFIRM: main towns] and are NOT emitted anywhere.
  areasServed: {
    cities: [
      "Jalandhar",
      "Phagwara",
      "Kapurthala",
      "Nakodar",
      "Kartarpur",
      "Adampur",
      "Goraya",
      "Phillaur",
      "Nurmahal",
      "Shahkot",
      "Banga",
      "Nawanshahr",
      "Hoshiarpur",
      "Tanda",
      "Dasuya",
      "Mukerian",
      "Moga",
      "Ludhiana",
      "Amritsar",
      "Gurdaspur",
      "Batala",
      "Pathankot",
    ],
    states: ["Punjab", "Himachal Pradesh", "Jammu and Kashmir"],
    country: { name: "India", code: "IN" },
  },
  localWords: {
    "gallbladder-stones": "pitte ki pathri",
    "gallstones-guide": "pitte ki pathri",
    "hernia-repair": "antra ki phitki",
    "piles-fissure-fistula": "bawaseer",
    "help-to-conceive": "bacche na hone ki samasya",
    "pregnancy-care": "garbhvati dekhbhal",
  } as Record<string, string>,
  // private facts never printed as numbers; each has a public phrase
  privateFacts: [
    { key: "consultation fee", phrase: "Consultation fee: shared at the time of booking" },
    { key: "surgery cost", phrase: "Surgery cost: estimated after the doctor examines you" },
  ],
  priceLevel: "₹₹", // relative price level only, never a fee (agency rule); change if the hospital wants another level
  indexNowKey: "htj-8f3a2c1e9b47d6a5", // generated once; served as /htj-8f3a2c1e9b47d6a5.txt
  verification: {
    google: "", // [CONFIRM: Search Console verification token]
    bing: "", // [CONFIRM: Bing Webmaster msvalidate.01 token]
  },
  profiles: {
    googleMaps: "https://maps.app.goo.gl/FH3RUaSAaCQk6cRg8", // official GBP share link (verified listing @31.299028,75.5943093)
    googleMapsDir: "https://www.google.com/maps/dir/?api=1&destination=Healing+Touch+Gastrosurgery+%26+Gynaecology+Hospital+Jalandhar",
    practo: "https://www.practo.com/jalandhar/hospital/healing-touch-gastrosurgery-and-gynae-hospital-golden-avenue",
    justdial: "", // no Justdial listing found; also on Lybrate, Bajaj Finserv, eka.care, Cloudnine (NS)
  },
} as const;

/** Whole years since a start year, e.g. 33 for 1993 in 2026. */
export const yearsSince = (y: number) => new Date().getFullYear() - y;
/** "33 years in general surgery" style lines for a doctor. */
export const experienceLines = (d: { experience: readonly { since: number; what: string }[] }) =>
  d.experience.map((e) => `${yearsSince(e.since)} years ${e.what}`);

export const DOCTORS_FACTS = [
  {
    slug: "dr-kanwal-jeet-singh",
    id: "#dr-kanwal-jeet-singh",
    name: "Dr. Kanwal Jeet Singh",
    unit: "Gut unit",
    unitColor: "#0A7CC2",
    // Wording supplied by the doctor, 29 Nov 2026.
    role: "General, gastrointestinal, laparoscopic and abdominal cancer surgeon, and gastrointestinal endoscopist.",
    credentials: "MS (General Surgery), gold medal; Fellowship in Surgical Gastroenterology and Laparoscopic Surgery, SGPGIMS Lucknow",
    training: "Fellowship in surgical gastroenterology and laparoscopic surgery, SGPGIMS Lucknow, 1997 to 2000",
    qualifications: [
      "MS (General Surgery), gold medal, DMC Ludhiana, 1994",
      "Fellowship in Surgical Gastroenterology and Laparoscopic Surgery, SGPGIMS Lucknow, 1997 to 2000",
    ],
    // Years are worked out from these start years, so they stay right each year
    // (33 and 27 years in 2026, as given by the doctor).
    experience: [
      { since: 1993, what: "in general surgery" },
      { since: 1999, what: "in gastrointestinal, laparoscopic and abdominal cancer surgery and GI endoscopy" },
    ],
    registration: "27683 (1992)",
    reviewLine:
      "Medically reviewed by Dr. Kanwal Jeet Singh, MS (General Surgery, gold medal), Fellowship in Surgical Gastroenterology and Laparoscopic Surgery (SGPGIMS Lucknow), Punjab Medical Council No. 27683.",
    specialtySchema: ["Surgical", "Gastroenterologic"],
    alumniOf: ["DMC Ludhiana", "SGPGIMS Lucknow"], // colleges named in qualifications
    languages: ["English", "Punjabi", "Hindi"],
    knowsAbout: [
      "Gallbladder and bile duct surgery",
      "Hernia repair",
      "Piles, fissure and fistula",
      "Endoscopy, colonoscopy and ERCP",
      "Appendix surgery",
      "GI cancer surgery",
      "Thyroid and breast surgery",
    ],
  },
  {
    slug: "dr-nivedita-singh",
    id: "#dr-nivedita-singh",
    name: "Dr. Nivedita Singh",
    unit: "Women's unit",
    unitColor: "#8E2077",
    role: "Obstetrician and gynaecologist.",
    credentials: "MBBS; MD (Obstetrics and Gynaecology)",
    experience: [{ since: 1999, what: "in obstetrics and gynaecology" }],
    qualifications: [
      "MBBS, GMC Chandigarh, 1996",
      "MD (Obstetrics and Gynaecology), PGIMS Rohtak, 2001",
    ],
    registration: "29621 (1997)",
    reviewLine:
      "Medically reviewed by Dr. Nivedita Singh, MBBS, MD (Obstetrics and Gynaecology), Punjab Medical Council No. 29621.",
    specialtySchema: ["Obstetric", "Gynecologic"],
    alumniOf: ["GMC Chandigarh", "PGIMS Rohtak"], // colleges named in qualifications
    languages: ["English", "Punjabi", "Hindi"],
    knowsAbout: [
      "Pregnancy care and delivery",
      "High-risk pregnancy",
      "Fibroids, cysts and gynae surgery",
      "Fertility and help to conceive",
    ],
  },
] as const;

// Hospital hours, confirmed by the doctors: open 24 hours, every day.
// Day -> [open, close] pairs in 24h. 0 = Sunday.
export const OPD_HOURS: Record<number, [number, number][]> = {
  0: [[0, 24]],
  1: [[0, 24]],
  2: [[0, 24]],
  3: [[0, 24]],
  4: [[0, 24]],
  5: [[0, 24]],
  6: [[0, 24]],
};
export const OPD_HOURS_CONFIRM = true; // doctors confirmed "Open 24 hours"
export const OPD_LABEL = "Open 24 hours";

export const PCPNDT = {
  en: "Sex determination and sex selection are not done at this centre. They are punishable under the PC&PNDT Act, 1994.",
  pa: "ਇਸ ਕੇਂਦਰ ਵਿੱਚ ਭਰੂਣ ਦੇ ਲਿੰਗ ਦੀ ਜਾਂਚ ਅਤੇ ਚੋਣ ਨਹੀਂ ਕੀਤੀ ਜਾਂਦੀ। ਇਹ PC&PNDT ਐਕਟ, 1994 ਅਧੀਨ ਸਜ਼ਾਯੋਗ ਅਪਰਾਧ ਹੈ।",
};

export const DEV = process.env.NODE_ENV !== "production";

/** Yellow [CONFIRM] chip text; rendered only in dev/preview builds. */
export function mapsUrl(kind: "search" | "dir" = "search") {
  if (kind === "search") return SITE.profiles.googleMaps;
  const q = encodeURIComponent(SITE.mapsQuery);
  return `https://www.google.com/maps/dir/?api=1&destination=${q}`;
}
