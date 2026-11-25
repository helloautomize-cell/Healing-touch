import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Story from "@/components/home/Story";
import Explainer from "@/components/home/Explainer";
import Services from "@/components/home/Services";
import Bento from "@/components/home/Bento";
import Carousel from "@/components/home/Carousel";
import Doctors from "@/components/home/Doctors";
import { Why, Steps, Library, Faq, Cta, Visit } from "@/components/home/Sections";
import { getContent } from "@/lib/content";
import { HERO_SRC, HERO_SRCSET, HERO_SIZES } from "@/lib/hero-image";
import { pageJsonLd } from "@/lib/seo/schema";
import { seoTitle, fitDescription } from "@/lib/seo/meta-fit";

const home = getContent("index");

export const metadata: Metadata = {
  title: { absolute: seoTitle(home.fm.title) },
  description: fitDescription(home.fm.description),
  alternates: {
    canonical: "/",
    types: { "text/markdown": "/index.md" },
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: pageJsonLd("index") }}
      />
      <link
        rel="preload"
        as="image"
        href={HERO_SRC}
        imageSrcSet={HERO_SRCSET}
        imageSizes={HERO_SIZES}
        fetchPriority="high"
      />
      <Hero />
      <Why />
      <Story />
      <Explainer />
      <Services />
      <Bento />
      <Carousel />
      <Doctors />
      <Steps />
      <Library />
      <Faq />
      <Cta />
      <Visit />
    </>
  );
}
