# Healing Touch Hospital, Jalandhar

Marketing and information site for www.healingtouchhospital.in — a gastro-surgery and gynae hospital in Jalandhar, Punjab.

Built with Next.js (App Router) + React 19 + Tailwind CSS 4. Deployed on Vercel.

## Commands

```bash
npm run dev     # local dev server
npm run build   # production build
npm run lint    # eslint
```

## Structure

| Path | What |
|---|---|
| `app/` | Routes, layouts, robots/sitemap/llms.txt handlers, `globals.css` |
| `components/` | Site chrome, illustrations, home/section components, `SiteEffects` |
| `content/pages/` | Page bodies consumed by the routes |
| `lib/` | `site-config.ts` (single source of truth), seo, content pipeline |
| `resources/content/` | Page copy read at runtime by the `index.md` mirrors |
| `public/` | Processed images and static assets |

Content and image sources, the approved design preview, and the generation/QA scripts live in the local workspace (`resources/`, `scripts/`) outside this repository.
