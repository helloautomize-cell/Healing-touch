// robots.txt as a route handler so preview hosts stay disallowed while the
// live custom domain is crawlable (S3.1).
import { headers } from "next/headers";
import { isIndexable } from "@/lib/indexing";
import { SITE } from "@/lib/site-config";
import { SITE_URL } from "@/lib/seo/url";

const BOTS = [
  "Googlebot",
  "Googlebot-Image",
  "Google-Extended",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "DuckDuckBot",
  "YandexBot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Meta-ExternalAgent",
  "Amazonbot",
  "CCBot",
  "cohere-ai",
  "MistralAI-User",
  "YouBot",
  "DiffBot",
  "Bytespider",
  "GoogleOther",
  "Google-CloudVertexBot",
  "DuckAssistBot",
  "Meta-ExternalFetcher",
];

export async function GET() {
  const host = ((await headers()).get("host") ?? "").toLowerCase();
  const preview = host.endsWith(".vercel.app") || !!process.env.PREVIEW_PASSWORD;
  const lines: string[] = [];
  lines.push(`# ${SITE.agency.credit} — ${SITE.agency.url}`);
  if (isIndexable && !preview) {
    lines.push("User-agent: *", "Allow: /", "Disallow: /api/", "Disallow: /*?_rsc=", "");
    for (const bot of BOTS) {
      lines.push(`User-agent: ${bot}`, "Allow: /", "Disallow: /api/", "Disallow: /*?_rsc=", "");
    }
  } else {
    lines.push("User-agent: *", "Disallow: /", "");
  }
  lines.push(
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    `# LLM guide: ${SITE_URL}/llms.txt`,
    `# Full content: ${SITE_URL}/llms-full.txt`,
    "",
  );
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
