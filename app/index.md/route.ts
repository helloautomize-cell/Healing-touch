// Markdown mirror of the home page (S3.8). Other pages get their own
// index.md/route.ts from scripts/convert-pages.mjs.
import { mirrorResponse } from "@/lib/content";

export function GET() {
  return mirrorResponse("/");
}
