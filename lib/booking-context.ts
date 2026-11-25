// Page -> booking context (kit Part 9): each service page pre-selects its
// doctor and reason in the WhatsApp message built from the page title.
import { SITE } from "./site-config";
import { whatsappUrl } from "./whatsapp";

const KJS = "Dr. Kanwal Jeet Singh, gut unit";
const NIV = "Dr. Nivedita Singh, women's unit";

/** slug (without /services/ prefix) -> default unit + reason for the form/message. */
export const BOOKING_CONTEXT: Record<string, { unit: string; reason: string }> = {
  "gallbladder-stones": { unit: KJS, reason: "Gallbladder stones" },
  "hernia-repair": { unit: KJS, reason: "Hernia repair" },
  "piles-fissure-fistula": { unit: KJS, reason: "Piles, fissure or fistula" },
  "endoscopy-colonoscopy-ercp": { unit: KJS, reason: "Endoscopy or colonoscopy" },
  "appendix-surgery": { unit: KJS, reason: "Appendix" },
  "gi-cancer-surgery": { unit: KJS, reason: "GI cancer surgery" },
  "thyroid-breast-surgery": { unit: KJS, reason: "Thyroid or breast surgery" },
  "pregnancy-care": { unit: NIV, reason: "Pregnancy care" },
  "high-risk-pregnancy": { unit: NIV, reason: "High-risk pregnancy" },
  "fibroids-cysts-gynae-surgery": { unit: NIV, reason: "Fibroids, cysts or gynae surgery" },
  "help-to-conceive": { unit: NIV, reason: "Help to conceive" },
  "dr-kanwal-jeet-singh": { unit: KJS, reason: "" },
  "dr-nivedita-singh": { unit: NIV, reason: "" },
};

/** Context for a route path, e.g. /services/gallbladder-stones/ or /doctors/x/. */
export function bookingContextFor(path: string) {
  const slug = path.split("/").filter(Boolean).pop() ?? "";
  return BOOKING_CONTEXT[slug];
}

/** Action-bar WhatsApp message built from the page title (kit M2 3.1). */
export function pageWhatsAppUrl(pageTitle?: string) {
  const base = `Hello ${SITE.name}, I would like to request an appointment.`;
  return whatsappUrl(pageTitle ? `${base} I am on the page: ${pageTitle}` : base);
}
