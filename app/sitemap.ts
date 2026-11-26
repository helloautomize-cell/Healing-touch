// Sitemap: every indexable route with git-based lastModified (falls back to a
// fixed date when the file has no commits yet) and full-size page images.
import type { MetadataRoute } from "next";
import { execSync } from "node:child_process";
import { allContent, type ContentPage } from "@/lib/content";
import { ANSWERS } from "@/content/answers/data";
import { SITE_URL } from "@/lib/seo/url";
import { readdirSync } from "node:fs";
import { join } from "node:path";

const FALLBACK_DATE = "2026-11-23";

const gitCache = new Map<string, string>();
function lastModified(page: ContentPage): string {
  if (gitCache.has(page.path)) return gitCache.get(page.path)!;
  let d = FALLBACK_DATE;
  try {
    const out = execSync(`git log -1 --format=%cs -- "${page.path}"`, {
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();
    if (out) d = out;
  } catch {
    /* uncommitted file -> fallback */
  }
  gitCache.set(page.path, d);
  return d;
}

const imgMap = (() => {
  const m = new Map<string, string>();
  const scan = (dir: string, base: string) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) scan(p, `${base}${e.name}/`);
      else if (!e.name.endsWith(".json") && !e.name.endsWith(".md"))
        m.set(e.name, `${base}${e.name}`);
    }
  };
  scan(join(process.cwd(), "public/images"), `${SITE_URL}/images/`);
  return m;
})();

function pageImages(page: ContentPage): string[] {
  // preview img/ references in the .md body map to /images/<dir>/<file>
  const names = [...page.body.matchAll(/src="img\/([^"]+)"/g)].map((m) => m[1]);
  return names.map((n) => imgMap.get(n)).filter((x): x is string => !!x);
}

export default function sitemap(): MetadataRoute.Sitemap {
  // /styleguide is noindex, 404 is not a route: excluded by construction.
  const pages: MetadataRoute.Sitemap = allContent()
    .filter((page) => page.fm.url !== "(not-found)")
    .map((page) => ({
      url: `${SITE_URL}${page.fm.url}`,
      lastModified: lastModified(page),
      changeFrequency: "monthly",
      priority: page.fm.url === "/" ? 1 : page.fm.group === "Core" ? 0.8 : 0.7,
      images: pageImages(page),
    }));
  const answers: MetadataRoute.Sitemap = ANSWERS.map((a) => ({
    url: `${SITE_URL}/guides/${a.slug}/`,
    lastModified: a.date,
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  return [...pages, ...answers];
}
