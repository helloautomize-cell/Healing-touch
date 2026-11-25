import { OPD_HOURS } from "./site-config";

export type OpdStatus = { open: boolean; until?: number };

/** Status of the OPD right now, in Asia/Kolkata time. */
export function opdStatus(now = new Date()): OpdStatus {
  const kolkata = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const day = kolkata.getDay();
  const t = kolkata.getHours() + kolkata.getMinutes() / 60;
  const ranges = OPD_HOURS[day] ?? [];
  for (const [a, b] of ranges) if (t >= a && t < b) return { open: true, until: b };
  return { open: false };
}

export function fmtHour(h: number) {
  const s = h > 12 ? h - 12 : h;
  return `${s} ${h >= 12 ? "pm" : "am"}`;
}

/** Session labels for an open weekday ("Open 24 hours" or "10 am to 2 pm"), derived from OPD_HOURS. */
export const OPD_SESSION_LABELS = (OPD_HOURS[1] ?? []).map(([a, b]) =>
  a === 0 && b === 24 ? "Open 24 hours" : `${fmtHour(a)} to ${fmtHour(b)}`,
);

export const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
export const DAY_FULL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;
/** Monday-first order matching the preview week chart. */
export const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0] as const;
/** Chart window: full day, 0:00 to 24:00. */
export const WEEK_START = 0;
export const WEEK_SPAN = 24;
