# SEO notes

Target: full-stack and mobile engineer (Flutter, Python / FastAPI, Laravel, React / Next.js / Astro,
AI-assisted development), Bandung, open to hybrid and remote.

## Where each SEO surface lives

| Surface | File |
|---|---|
| Title, description, keywords, Open Graph, Twitter | `src/app/layout.tsx` |
| JSON-LD (Person, BreadcrumbList, WebSite) | `src/app/page.tsx` |
| Social preview image (1200x630, generated) | `src/app/opengraph-image.tsx` |
| Favicons | `src/app/icon.tsx`, `src/app/apple-icon.tsx`, `public/favicon.svg` |
| Sitemap, robots | `public/sitemap.xml`, `public/robots.txt` |

## Rules for keeping it honest

- The page is a single URL. Do not list `/#about`-style hash links in the sitemap; crawlers ignore fragments.
- Titles, descriptions, keywords and JSON-LD must say the same thing as the hero. When the hero changes, change all of them.
- Do not claim employers, clients, numbers or skills that the CV does not.
- Project cards that name a client keep it withheld (see `Projects.tsx`).
- `sitemap.xml` has a hand-written `lastmod`; update it when content changes.

## Checking

```
npm run build
curl -s https://faridsavarudin.vercel.app/ | grep -o "<title>.*</title>"
curl -s https://faridsavarudin.vercel.app/opengraph-image -o /dev/null -w "%{http_code}\n"
```
