// RSS 2.0 for the patient guides (S3.9). Never /feed — that path is a 410.
import { allContent, plainBody } from "@/lib/content";
import { SITE } from "@/lib/site-config";
import { SITE_URL } from "@/lib/seo/url";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function GET() {
  const guides = allContent().filter((p) => p.slug === "gallstones-guide");
  const items = guides
    .map((p) => {
      const body = plainBody(p);
      return `  <item>
    <title>${esc(p.fm.title.replace(/\s*\|.*$/, "").trim())}</title>
    <link>${SITE_URL}${p.fm.url}</link>
    <guid isPermaLink="true">${SITE_URL}${p.fm.url}</guid>
    <description>${esc(p.fm.description)}</description>
    <content:encoded><![CDATA[${body}]]></content:encoded>
    <author>${esc(p.fm.reviewer)}</author>
  </item>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/">
<channel>
  <title>Patient guides | ${esc(SITE.name)}</title>
  <link>${SITE_URL}/guides/</link>
  <description>${esc("Plain-language patient guides from the doctors at " + SITE.name)}</description>
  <language>en-in</language>
${items}
</channel>
</rss>
`;
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
