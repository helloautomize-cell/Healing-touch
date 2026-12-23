import type { Metadata, Viewport } from "next";
import { Newsreader, Figtree, IBM_Plex_Mono, Noto_Sans_Gurmukhi } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site-config";
import { SITE_URL } from "@/lib/seo/url";
import { isIndexable } from "@/lib/indexing";
import { websiteNode, organizationNode } from "@/lib/seo/schema";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import MobileBar from "@/components/site/MobileBar";
import { DesktopQuickActions } from "@/components/site/DesktopQuickActions";
import CookieBanner from "@/components/site/CookieBanner";
import SiteEffects from "@/components/site/SiteEffects";
import { SpeedInsights } from "@vercel/speed-insights/next";

// Fonts use swap fallbacks instead of competing with the hero image for
// the first-request bandwidth. Plex Mono and Gurmukhi also load on demand.
const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
  preload: false,
});
const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
  preload: false,
});
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});
const gurmukhi = Noto_Sans_Gurmukhi({
  subsets: ["gurmukhi"],
  weight: ["400", "600"],
  variable: "--font-gurmukhi",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Healing Touch Hospital, Jalandhar · Gut surgery and women's care",
    template: "%s | Healing Touch Hospital, Jalandhar",
  },
  description:
    `Healing Touch is a hospital in ${SITE.address.area}, Jalandhar, run by Dr. Kanwaljeet Singh, Senior Consultant Gastrointestinal, Laparoscopic, General & Abdominal Cancer Surgeon, and Dr. Nivedita Singh, obstetrician and gynaecologist, since ${SITE.founded.year}.`,
  icons: { icon: "/images/brand/logo-mark-favicon.svg" },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
    images: [{ url: "/images/clinic/building-front.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
  robots: isIndexable
    ? {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      }
    : { index: false, follow: false },
  // Search Console + Bing tokens; emitted once the real tokens land in
  // SITE.verification.
  verification: {
    ...(SITE.verification.google ? { google: SITE.verification.google } : {}),
    ...(SITE.verification.bing ? { other: { "msvalidate.01": SITE.verification.bing } } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: "#FBF7EF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${newsreader.variable} ${figtree.variable} ${plexMono.variable} ${gurmukhi.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [websiteNode(), organizationNode()],
            }),
          }}
        />
        {/* adds .js to <html> before paint so reveal pre-states never flash */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');try{if(localStorage.getItem('ht-big')==='1')document.documentElement.classList.add('big')}catch(e){}",
          }}
        />
        <a className="sr" href="#top">
          Skip to content
        </a>
        <SiteEffects />
        <Header />
        <main id="top">{children}</main>
        <Footer />
        <MobileBar />
        <DesktopQuickActions />
        <CookieBanner />
        {/* Speed Insights script only exists on Vercel; locally it 404s */}
        {process.env.VERCEL ? <SpeedInsights /> : null}
      </body>
    </html>
  );
}
