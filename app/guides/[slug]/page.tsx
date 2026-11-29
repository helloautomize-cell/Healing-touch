// Patient answer pages: /guides/<slug>/
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AnswerBody, { answerCrumbs } from "@/content/answers/AnswerBody";
import { ANSWERS, getAnswer, type Answer } from "@/content/answers/data";
import { clinicNode, physicianStub } from "@/lib/seo/schema";
import { abs, SITE_URL } from "@/lib/seo/url";
import { seoTitle, fitDescription } from "@/lib/seo/meta-fit";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ANSWERS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getAnswer(slug);
  if (!a) return {};
  return {
    title: {
      absolute: seoTitle(
        `${a.seoTitle ?? a.title} | Healing Touch Hospital`,
        `${a.seoTitle ?? a.title} | Healing Touch`,
        a.seoTitle ?? a.title,
        `${a.title.split(":")[0]} | Healing Touch`,
        a.title.split(":")[0],
      ),
    },
    description: fitDescription(a.description),
    openGraph: { type: "article", publishedTime: a.date, modifiedTime: a.date },
    alternates: {
      canonical: `/guides/${a.slug}/`,
      types: { "text/markdown": `/guides/${a.slug}/index.md` },
    },
  };
}

const strip = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");

function jsonLd(a: Answer): string {
  const url = abs(`/guides/${a.slug}/`);
  const docSlug = a.doctor === 0 ? "dr-kanwal-jeet-singh" : "dr-nivedita-singh";
  const docRef = { "@id": `${SITE_URL}/#${docSlug}` };
  const crumbs = answerCrumbs(a);
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${url}#webpage`,
        url,
        name: a.h1,
        description: a.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        inLanguage: "en-IN",
        audience: { "@type": "Patient" },
        datePublished: a.date,
        lastReviewed: a.date,
        reviewedBy: docRef,
        author: docRef,
        publisher: { "@id": `${SITE_URL}/#organization` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: a.h1,
        description: a.description,
        datePublished: a.date,
        dateModified: a.date,
        articleSection: "Patient guides",
        keywords: a.keywords.join(", "),
        citation: a.refs,
        image: abs(`/images/doctors/${docSlug}.jpg`),
        author: docRef,
        reviewedBy: docRef,
        publisher: { "@id": `${SITE_URL}/#organization` },
        mainEntityOfPage: { "@id": `${url}#webpage` },
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: a.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: strip(f.a) },
        })),
      },
      physicianStub(docSlug),
      clinicNode(),
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: crumbs.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.label,
          item: c.href ? abs(c.href) : url,
        })),
      },
    ],
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const a = getAnswer(slug);
  if (!a) notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(a) }} />
      <AnswerBody a={a} />
    </>
  );
}
