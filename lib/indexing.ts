// Indexing switch (SEO standard S2): production is indexable by default;
// previews and local builds stay noindex unless NEXT_PUBLIC_ALLOW_INDEXING.
export const isIndexable =
  process.env.VERCEL_ENV === "production" ||
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
