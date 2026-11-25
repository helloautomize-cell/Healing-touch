// WhatsApp booking (kit Part 9.1): shared validation + message build, used by
// the client submit handler and the no-JS Server Action.
import { SITE, OPD_HOURS } from "./site-config";
import { whatsappUrl } from "./whatsapp";

export type BookingValues = {
  name: string;
  phone: string; // normalised: 10 digits
  age: string;
  ageUnit: string;
  unit: string;
  reason: string;
  day: string;
  slot: string;
  city: string;
  note: string;
  under18: boolean;
  guardian: string;
};

export type BookingErrors = Partial<
  Record<"name" | "phone" | "age" | "reason" | "day" | "under18" | "guardian" | "consent", string>
>;

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Open OPD weekday names, derived from OPD_HOURS (kit: closed days refused). */
export function bookingDays(): string[] {
  return DAY_NAMES.filter((_, d) => (OPD_HOURS[d] ?? []).length > 0);
}

/** OPD session labels ("Open 24 hours" or "10 am to 2 pm"), derived from OPD_HOURS. */
export function bookingSlots(): string[] {
  const fmt = (h: number) => (h === 12 ? "12 pm" : h > 12 ? `${h - 12} pm` : `${h} am`);
  const seen = new Set<string>();
  for (const ranges of Object.values(OPD_HOURS))
    for (const [a, b] of ranges)
      seen.add(a === 0 && b === 24 ? "Open 24 hours" : `${fmt(a)} to ${fmt(b)}`);
  return [...seen];
}

const CLOSED_NAME = DAY_NAMES.find((_, d) => !(OPD_HOURS[d] ?? []).length) ?? "Sunday";

/** Strip WhatsApp markdown chars and cap a free-text field. */
const clean = (s: string, max = 200) =>
  s.replace(/[*_~`]/g, "").replace(/\s+/g, " ").trim().slice(0, max);

/** Normalise an Indian mobile to 10 digits (drops +91 / 0 prefixes). */
export function normalisePhone(raw: string): string {
  let d = raw.replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return d;
}

export function readBookingForm(fd: FormData): {
  values: BookingValues;
  errors: BookingErrors;
} {
  const name = clean(String(fd.get("name") ?? ""));
  const phone = normalisePhone(String(fd.get("phone") ?? ""));
  const age = clean(String(fd.get("age") ?? ""));
  const ageUnit = clean(String(fd.get("ageUnit") ?? "Years")) || "Years";
  const unit = clean(String(fd.get("unit") ?? ""));
  const reason = clean(String(fd.get("reason") ?? ""));
  const day = clean(String(fd.get("day") ?? ""));
  const slot = clean(String(fd.get("slot") ?? ""));
  const city = clean(String(fd.get("city") ?? ""));
  const note = clean(String(fd.get("note") ?? ""));
  const under18 = !!fd.get("under18");
  const guardian = clean(String(fd.get("guardian") ?? ""));

  const ageNum = age ? Number(age) : NaN;
  const minor = !isNaN(ageNum) && (ageUnit === "Months" ? ageNum >= 0 : ageNum < 18);

  const errors: BookingErrors = {};
  if (!name) errors.name = "Please enter the patient's name.";
  if (!/^[6-9]\d{9}$/.test(phone))
    errors.phone = "Please enter a 10 digit mobile number.";
  if (!age || isNaN(ageNum) || ageNum < 0 || ageNum > 120)
    errors.age = "Please enter the patient's age.";
  if (!reason) errors.reason = "Please choose a reason for the visit.";
  if (day && !bookingDays().includes(day))
    errors.day = `The hospital is closed on ${CLOSED_NAME}s. Please choose another day.`;
  if (minor && !under18)
    errors.under18 =
      "The patient is under 18, so a parent or guardian must book. Please tick the box and give the guardian's name.";
  if (under18 && !guardian)
    errors.guardian = "Please give the guardian's name for a patient under 18.";
  if (!fd.get("consent"))
    errors.consent = "Please tick the box so we can reply on WhatsApp.";
  return { values: { name, phone, age, ageUnit, unit, reason, day, slot, city, note, under18, guardian }, errors };
}

/** The wa.me URL for the validated values. Message format per Part 9.1. */
export function bookingWhatsappUrl(v: BookingValues): string {
  const greeting = unitIsDoctor(v.unit)
    ? `Hello ${v.unit.split(",")[0]}, I would like to request an appointment.`
    : "Hello Healing Touch Hospital, I would like to request an appointment.";
  const lines = [
    greeting,
    `*Patient's name:* ${v.name}`,
    `*Mobile number:* +91 ${v.phone}`,
    `*Age:* ${v.age} ${v.ageUnit}`,
    v.unit && `*Which doctor:* ${v.unit}`,
    v.reason && `*Reason for visit:* ${v.reason}`,
    `*Preferred day:* ${v.day || "Any day"}`,
    v.slot && `*Preferred time:* ${v.slot}`,
    v.city && `*City:* ${v.city}`,
    v.note && `*Problem:* ${v.note}`,
    "I agree to be contacted about this appointment.",
    v.under18 &&
      `*Guardian:* ${v.guardian}. I am the patient's parent or guardian and I agree to be contacted about this appointment.`,
    `Sent from ${SITE.domain}`,
  ]
    .filter(Boolean)
    .join("\n")
    .slice(0, 1500);
  return whatsappUrl(lines);
}

function unitIsDoctor(unit: string) {
  return unit.startsWith("Dr.");
}
