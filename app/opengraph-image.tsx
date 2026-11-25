// Home OG card (S6.11) — also the fallback for routes without their own image.
import { ogImage } from "@/lib/seo/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "nodejs";
export default function Image() {
  return ogImage("Healing Touch Hospital, Jalandhar", "Gut surgery and women's care");
}
