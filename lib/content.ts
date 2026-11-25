// Content pipeline: loads resources/content/**.md with Zod-validated
// frontmatter. The .md is the source for words; the matching
// resources/preview/<slug>.html is the source for components and order.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const CONTENT_DIR = join(process.cwd(), "resources/content");

const FaqSchema = z.object({ q: z.string(), a: z.string() });

export const FrontmatterSchema = z.object({
  title: z.string(),
  url: z.string().refine((u) => u === "(not-found)" || (u.startsWith("/") && u.endsWith("/"))),
  description: z.string(),
  group: z.string(),
  reviewer: z.string().default(""),
  lastReviewed: z.string().default(""),
  illustration: z.string().default(""),
  previewFile: z.string(),
  faqs: z.array(FaqSchema).default([]),
  Related: z
    .array(z.object({ label: z.string(), url: z.string() }))
    .optional(),
});
export type Frontmatter = z.infer<typeof FrontmatterSchema>;

export type ContentPage = {
  slug: string; // preview filename without .html, e.g. "gallbladder-stones"
  fm: Frontmatter;
  body: string; // raw markdown-ish body (source for words / plain text)
  path: string; // content file path, for git lastModified
};

function* walk(dir: string): Generator<string> {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.name.endsWith(".md")) yield p;
  }
}

const cache: { pages?: ContentPage[] } = {};

export function allContent(): ContentPage[] {
  if (cache.pages) return cache.pages;
  const pages: ContentPage[] = [];
  for (const path of [...walk(CONTENT_DIR)].sort()) {
    const { data, content } = matter(readFileSync(path, "utf8"));
    const fm = FrontmatterSchema.parse(data);
    const previewSlug = fm.previewFile.replace(/^.*\//, "").replace(/\.html$/, "");
    pages.push({ slug: previewSlug, fm, body: content, path });
  }
  cache.pages = pages;
  return pages;
}

export function getContent(slug: string): ContentPage {
  const p = allContent().find((c) => c.slug === slug);
  if (!p) throw new Error(`content page not found: ${slug}`);
  return p;
}

export function getByUrl(url: string): ContentPage | undefined {
  return allContent().find((c) => c.fm.url === url);
}

// ---- plain-text + markdown mirrors (llms.txt, llms-full.txt, *.md routes) ----

// filename -> /images/<dir>/<file>, same lookup the converter and sitemap use
let _imgMap: Map<string, string> | undefined;
export function imageUrlByName(name: string): string | undefined {
  if (!_imgMap) {
    _imgMap = new Map();
    const scan = (dir: string, base: string) => {
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        const p = join(dir, e.name);
        if (e.isDirectory()) scan(p, `${base}${e.name}/`);
        else if (!e.name.endsWith(".json") && !e.name.endsWith(".md"))
          _imgMap!.set(e.name, `${base}${e.name}`);
      }
    };
    try {
      scan(join(process.cwd(), "public/images"), "/images/");
    } catch {
      /* images dir absent */
    }
  }
  return _imgMap.get(name.replace(/^.*\//, ""));
}

/** Body with comments, {{markers}} and [CONFIRM] chips stripped, for llms-full. */
export function plainBody(page: ContentPage): string {
  let t = page.body;
  t = t.replace(/<!--[\s\S]*?-->/g, "");
  t = t.replace(/\{\{[^}]*\}\}/g, "");
  t = t.replace(/\\\[(CONFIRM|TODO)[^\]]*\]/g, "");
  t = t.replace(/\[(CONFIRM|TODO)[^\]]*\]/g, "");
  // inline html tags -> text, headings/lists keep their shape
  t = t.replace(/<img[^>]*alt="([^"]*)"[^>]*>/g, "\nImage: $1\n");
  t = t.replace(/<img[^>]*>/g, "");
  t = t.replace(/<a\s[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, "$2 ($1)");
  t = t.replace(/<[^>]+>/g, "");
  t = t.replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n");
  return t.trim();
}

/** The raw markdown for the /<path>.md mirror: frontmatter stripped, tags kept minimal. */
export function markdownMirror(page: ContentPage): string {
  let t = page.body;
  t = t.replace(/\{\{illustration:([^}]*)\}\}/g, "\n\n_Illustration: $1._\n\n");
  t = t.replace(/\\\[(CONFIRM|TODO)[^\]]*\]/g, "");
  t = t.replace(/\[(CONFIRM|TODO)[^\]]*\]/g, "");
  t = t.replace(/<a\s[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, "[$2]($1)");
  t = t.replace(/<img[^>]*alt="([^"]*)"[^>]*src="([^"]*)"[^>]*>/g, (m, alt, src) => {
    const u = imageUrlByName(src);
    return u ? `![${alt}](${u})` : `Image: ${alt}`;
  });
  t = t.replace(/<img[^>]*src="([^"]*)"[^>]*alt="([^"]*)"[^>]*>/g, (m, src, alt) => {
    const u = imageUrlByName(src);
    return u ? `![${alt}](${u})` : `Image: ${alt}`;
  });
  t = t.replace(/<img[^>]*>/g, "");
  t = t.replace(/<figcaption>([\s\S]*?)<\/figcaption>/g, "_$1_");
  t = t.replace(/<[^>]+>/g, "");
  return `# ${page.fm.title.replace(/\s*\|.*$/, "")}\n\n${t.trim()}\n`;
}

/** Response for /<path>/index.md mirror routes (S3.8). */
export function mirrorResponse(url: string): Response {
  const page = getByUrl(url);
  if (!page) return new Response("Not found", { status: 404 });
  return new Response(markdownMirror(page), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "X-Robots-Tag": "noindex",
    },
  });
}
