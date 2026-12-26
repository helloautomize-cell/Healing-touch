import type { NextConfig } from "next";
import { isIndexable } from "./lib/indexing";

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  // Inline page CSS into the HTML so no render-blocking stylesheet request
  // exists on slow connections (Lighthouse: ~530ms on the critical path).
  experimental: { inlineCss: true },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // 301s from the old flat .html site (audit section 5). Sources match the
  // pathname only; targets are the closest live page, never the home page.
  async redirects() {
    const map: [string, string][] = [
      ["/index.html", "/"],
      ["/aboutus.html", "/hospital/"],
      ["/departments.html", "/services/"],
      ["/general-surgery.html", "/services/"],
      ["/laparoscopic-surgery.html", "/services/"],
      ["/surgical-gastroenterology.html", "/services/gi-cancer-surgery/"],
      ["/interventional-gastroenterology.html", "/services/endoscopy-colonoscopy-ercp/"],
      ["/gynaecology-services.html", "/services/fibroids-cysts-gynae-surgery/"],
      ["/gynaecological-procedures.html", "/services/fibroids-cysts-gynae-surgery/"],
      ["/infertility-services.html", "/services/help-to-conceive/"],
      ["/normal-delivery.html", "/services/pregnancy-care/"],
      ["/painless-delivery.html", "/services/pregnancy-care/"],
      ["/high-risk-pregnancies.html", "/services/high-risk-pregnancy/"],
      ["/caesarean-delivery.html", "/services/pregnancy-care/"],
      ["/gynaecological-oncology.html", "/services/fibroids-cysts-gynae-surgery/"],
      ["/faculty.html", "/doctors/"],
      ["/dr-kj.html", "/doctors/dr-kanwal-jeet-singh/"],
      ["/research.html", "/doctors/dr-kanwal-jeet-singh/"],
      ["/news.html", "/hospital/"],
      ["/hospital-tour.html", "/hospital/"],
      ["/e-consultation.html", "/contact/"],
      ["/contactus.html", "/contact/"],
      ["/privacy-policy.html", "/privacy-policy/"],
      ["/e-consultation/e_consultation.php", "/contact/"],
    ];
    return map.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  async headers() {
    const base = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
      },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      {
        key: "Content-Security-Policy",
        value: [
          "default-src 'self'",
          // Next.js emits inline hydration scripts; GA loads after consent.
          // Dev adds 'unsafe-eval' because React's dev runtime needs it.
          `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com${
            process.env.NODE_ENV === "production" ? "" : " 'unsafe-eval'"
          }`,
          "style-src 'self' 'unsafe-inline'",
          "img-src 'self' data: https:",
          "font-src 'self'",
          // Google Maps embed (lazy) and YouTube-nocookie facades only.
          "frame-src https://www.google.com https://www.youtube-nocookie.com",
          "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://vitals.vercel-insights.com",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'self' https://wa.me",
          "frame-ancestors 'self'",
        ].join("; "),
      },
    ];
    if (isIndexable) {
      base.push({
        key: "Strict-Transport-Security",
        value: "max-age=31536000; includeSubDomains",
      });
    } else {
      // until the real domain is live, nothing gets indexed on any host
      base.push({ key: "X-Robots-Tag", value: "noindex" });
    }
    return [
      // Share images and Markdown copies are for link previews and AI tools,
      // not search results: keep them out of Google's index.
      ...[
        "/opengraph-image",
        "/:path*/opengraph-image",
        "/twitter-image",
        "/:path*/twitter-image",
        "/og/:path*",
        "/:path(.*\\.md)",
      ].map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      })),
      { source: "/:path*", headers: base }];
  },
};

export default nextConfig;
