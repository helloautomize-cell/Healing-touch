import Link from "next/link";

export type Crumb = { label: string; href?: string };

/**
 * Breadcrumb trail for inner pages (M2 3.1): visible <nav>. The matching
 * BreadcrumbList JSON-LD is emitted inside the page's single @graph by
 * pageJsonLd(slug, CRUMBS) — see the generated route wrappers.
 */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol style={{ display: "contents", listStyle: "none", margin: 0, padding: 0 }}>
        {items.map((it, i) => (
          <li key={i} style={{ display: "contents" }}>
            {i > 0 && <span aria-hidden="true">·</span>}
            {it.href && i < items.length - 1 ? (
              <Link href={it.href}>{it.label}</Link>
            ) : (
              <span aria-current="page">{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
