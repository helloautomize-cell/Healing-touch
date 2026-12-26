// Edge request handling:
// 1) Optional Basic-auth gate — set PREVIEW_PASSWORD on the project to
//    password-protect a deployment (used for the review preview).
// 2) Canonical host — in production, 308 non-canonical real domains
//    (www/apex variant) to SITE_URL (S3.3). *.vercel.app preview hosts are
//    exempt: they stay reachable for review and get noindex instead.
// 3) 410 Gone for dead WordPress-era URLs so crawlers drop them quickly.
import { NextResponse, type NextRequest } from "next/server";
import { isIndexable } from "@/lib/indexing";
import { SITE_URL } from "@/lib/seo/url";

// css/ and js/ are the old site's theme folders; this build serves its own
// files from /_next/, so those paths only ever 404.
const GONE = /^\/(wp-content\/.*|wp-json(\/.*)?|xmlrpc\.php|feed(\/.*)?|css\/.*|js\/.*)$/;
const CANON_HOST = new URL(SITE_URL).host;

export function proxy(req: NextRequest) {
  const pw = process.env.PREVIEW_PASSWORD;
  if (pw) {
    const auth = req.headers.get("authorization") ?? "";
    const ok = auth.startsWith("Basic ") && atob(auth.slice(6)) === `preview:${pw}`;
    if (!ok) {
      return new NextResponse("Preview deployment — sign in to view.", {
        status: 401,
        headers: {
          "WWW-Authenticate": 'Basic realm="Healing Touch preview", charset="UTF-8"',
          "X-Robots-Tag": "noindex",
        },
      });
    }
  }

  const host = (req.headers.get("host") ?? "").toLowerCase();
  const isLocal = /^(localhost|127\.0\.0\.1|\[?::1\]?)(:\d+)?$/.test(host);
  const isVercelHost = host.endsWith(".vercel.app");
  if (isIndexable && host && host !== CANON_HOST && !isLocal && !isVercelHost) {
    return NextResponse.redirect(
      new URL(req.nextUrl.pathname + req.nextUrl.search, SITE_URL),
      308,
    );
  }

  if (GONE.test(req.nextUrl.pathname)) {
    return new NextResponse("Gone", {
      status: 410,
      headers: { "X-Robots-Tag": "noindex" },
    });
  }
  const res = NextResponse.next();
  if (isVercelHost) res.headers.set("X-Robots-Tag", "noindex");
  return res;
}

export const config = {
  matcher: "/:path*",
};
