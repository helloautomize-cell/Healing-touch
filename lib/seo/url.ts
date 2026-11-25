// Canonical site URL. NEXT_PUBLIC_SITE_URL overrides; no trailing slash.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.healingtouchhospital.in"
).replace(/\/+$/, "");

export function abs(path = "/"): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${p}`;
}
