// robots.txt as a route handler so it can switch per environment (S3.1).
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

export function GET() {
  const lines: string[] = [];
  lines.push(`# ${SITE.agency.credit} — ${SITE.agency.url}`);
  if (isIndexable) {
    lines.push("User-agent: *", "Allow: /", "Disallow: /api/", "");
    for (const bot of BOTS) {
      lines.push(`User-agent: ${bot}`, "Allow: /", "Disallow: /api/", "");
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
