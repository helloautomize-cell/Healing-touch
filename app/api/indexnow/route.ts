// IndexNow (S3.5): GET or POST with `Authorization: Bearer CRON_SECRET` submits
// URLs whose sitemap lastmod falls in the last 48h; ?all=1 submits everything.
// Vercel cron calls GET with the bearer header when CRON_SECRET is set.
import { SITE } from "@/lib/site-config";
import { SITE_URL } from "@/lib/seo/url";
import sitemap from "@/app/sitemap";

async function handler(req: Request) {
  const auth = req.headers.get("authorization") ?? "";
  if (!process.env.CRON_SECRET || auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  const all = new URL(req.url).searchParams.get("all") === "1";
  const cutoff = Date.now() - 48 * 3600 * 1000;
  const urls = sitemap()
    .filter(
      (e) => all || (e.lastModified && new Date(e.lastModified).getTime() >= cutoff),
    )
    .map((e) => e.url);
  if (!urls.length) return Response.json({ submitted: 0 });
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      host: new URL(SITE_URL).host,
      key: SITE.indexNowKey,
      keyLocation: `${SITE_URL}/${SITE.indexNowKey}.txt`,
      urlList: urls,
    }),
  });
  return Response.json({ submitted: urls.length, status: res.status });
}

export const GET = handler;
export const POST = handler;
