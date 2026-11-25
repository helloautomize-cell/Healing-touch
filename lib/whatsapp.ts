import { SITE } from "./site-config";

/** Page-based WhatsApp message for the action bar and header booking link. */
export function whatsappUrl(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function bookUrl(pageTitle?: string) {
  const msg = pageTitle
    ? `Hello Healing Touch Hospital, I would like to request an appointment. I am on the page: ${pageTitle}`
    : "Hello Healing Touch Hospital, I would like to request an appointment.";
  return whatsappUrl(msg);
}

export function askUrl(topic: string) {
  return whatsappUrl(`Hello, I would like to ask about ${topic}.`);
}

export function doctorUrl(name: string) {
  return whatsappUrl(`Hello, I would like to see ${name}.`);
}
