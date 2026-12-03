# Portfolio

A personal developer portfolio for a mobile & full-stack developer: home, work (filterable), project case studies, about, tech stack, blog and contact. Built with Next.js 16 (App Router, static export), React 19, TypeScript and Tailwind CSS v4. The visual design lives in [`design-guide/`](design-guide/README.md).

Every page is prerendered at build time from local JSON and Markdown into a static site (`out/`), published to GitHub Pages at https://zeeshanayaz.github.io/portfolio-me. No server, database or CMS.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` | Static export to `out/` (also type-checks), then `scripts/flatten-prefetch.mjs` |
| `npm run lint` | ESLint |

## Editing content

All content is in `data/` (JSON) and `content/blog/` (Markdown). Components only render it; you shouldn't need to touch TSX to change text, projects or links.

| File | Holds |
| --- | --- |
| `data/site.json` | Name, brand, production URL, email, location, availability, resume path, SEO defaults |
| `data/navigation.json` | Header, mobile menu and footer links |
| `data/pages.json` | Headings and copy for every page and section |
| `data/about.json` | Bio, highlights, values, optional photo and interests |
| `data/stats.json` | The four home-page stats |
| `data/services.json` | The four domain cards (Mobile, Web, Websites, AI) |
| `data/process.json` | The four-step process |
| `data/experience.json`, `data/education.json` | Timelines on the About page |
| `data/technologies.json` | Tech stack groups (Stack page and home preview) |
| `data/projects.json` | Project categories and every project (cards, filters and case-study pages) |
| `data/blog.json` | Blog categories and post metadata. Bodies are `content/blog/<slug>.md` |
| `data/social-links.json` | GitHub, LinkedIn… (footer, contact, menu) |
| `data/testimonials.json` | Genuine testimonials only. Empty means the section is hidden |

The shapes are defined in [`lib/types.ts`](lib/types.ts). When you add a field, add it to the type too. Leave optional fields out instead of using `""` or `null`. The build fails on duplicate slugs or unknown categories.

### Adding a project

1. Add an entry to `projects` in `data/projects.json` (copy an existing one). `slug` is the URL, so keep it kebab-case and stable.
2. `type` picks the case-study layout: `mobile` uses phone mockups and a screens strip, `web` / `website` / `ai` use a browser frame.
3. Without images, cards and case studies use drawn monochrome mockups (`visual`: `phone`, `voice`, `laptop`, `browser`, `ai`). To use real screenshots, put `.webp`/`.avif` files in `public/projects/<slug>/` and add `thumbnail`, `heroImage` or `screens[].image` with `src`, `alt`, `width` and `height`.
4. `links` keys are all optional: `appStore`, `playStore` (official badges), `live`, `demo`, `website`, `caseStudy`, `github`. Only the links present are shown. New link types go in [`lib/links.ts`](lib/links.ts).
5. Optional sections render only when their data exists: `results`, `steps`, `architecture`, `screens`, `overview`, `challenge`, `solution`, `duration`, `status`.

### Adding a blog post

Add metadata to `data/blog.json` and write `content/blog/<slug>.md`. Reading time and the table of contents (from `##`/`###` headings) are generated.

## Placeholder content: replace before launch

The repo ships with sample content so every page renders. Anything in `[brackets]` is a placeholder, following the design guide's convention.

- **Projects** Pulse, Forma, Atlas, Echo, Harbor & Co. and Ledger are samples. Their `results`, store links and the screenshots in `public/projects/pulse/` (labelled "PLACEHOLDER SCREEN") are not real.
- **Stats, experience, education, location, response time**: bracketed placeholders.
- **Blog posts** are marked "Sample article" at the top.
- **`site.json` `url`** is the GitHub Pages address, base path included. Canonical URLs, the sitemap and Open Graph tags depend on it; change it if you move to a custom domain.
- **`site.json` `email`** and **`social-links.json`** URLs.
- **Resume**: `public/resume/resume.pdf` is a one-page placeholder.
- **Portrait**: add `photo` to `about.json` (a black-and-white image in `public/`) to replace the silhouette.

## Contact form

The form validates in the browser (zod). GitHub Pages has no server, so it cannot send messages yet: on submit it shows a "not connected yet" message with your email address. It never fakes success. To enable sending, post the form from `components/contact/ContactForm.tsx` to a browser-friendly form service (Formspree, Web3Forms…).

## Deploying

Pushing to `main` runs `.github/workflows/deploy-pages.yml`, which builds with `PAGES_BASE_PATH=/portfolio-me` and publishes `out/` to GitHub Pages. One-time setup: in the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.

Because the site lives under `/portfolio-me`, local files in `public/` must be referenced through `assetPath()` (`lib/format.ts`) or the `Image` wrapper in `components/shared/Image.tsx`; `<Link>` and metadata URLs add the base path themselves. To check the Pages build locally, run `PAGES_BASE_PATH=/portfolio-me npm run build` (in PowerShell: `$env:PAGES_BASE_PATH='/portfolio-me'; npm run build`) and serve the parent of a `portfolio-me/` copy of `out/`.

## Project structure

```text
app/                 routes, metadata, sitemap.ts, robots.ts, OG images
components/
  layout/            header, mobile menu, footer
  home/              home-page sections
  projects/          card, thumbnails, mockups, gallery + lightbox, case-study sections
  about/ blog/ contact/ shared/
content/blog/        Markdown article bodies
data/                all site content (JSON)
lib/                 types, data loaders, blog renderer, link map, contact schema
scripts/             post-build fix for the static export (prefetch file names)
.github/workflows/   GitHub Pages deploy
public/              badges, resume, project images
design-guide/        the approved design (reference only)
```

## Notes

- **Dark mode** follows the visitor's system setting. Tokens are in `app/globals.css`.
- **Motion** is CSS-only (scroll reveal, orbit, hover) and switches off with `prefers-reduced-motion`.
- **Static by default**: the root layout exports `ensureStatic = 'navigation'`, so the build fails if a change adds request-time rendering.
