# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Personal developer portfolio: home, work (`/projects`), case studies (`/projects/[slug]`), about, stack, blog (`/blog`, `/blog/[slug]`) and contact. The approved visual design is in `design-guide/` (canvas `.dc.html` files are the source of truth for layout, spacing and tokens). Content is sample/placeholder until replaced; anything in `[brackets]` is a placeholder (see README).

## Commands

```bash
npm run dev     # next dev (Turbopack)
npm run build   # production build; also type-checks. Run it to verify changes
npm run start   # serve the production build
npm run lint    # eslint (flat config: next core-web-vitals + typescript)
npx eslint app/page.tsx   # lint a single file
npx tsc --noEmit          # type-check without building
```

No test runner is set up. Verify visually: Chrome headless cannot go below 500px wide, so use Playwright viewport emulation for 360/390px checks.

## Stack and non-obvious config

- **Next.js 16.5 / React 19.3, App Router, no `src/` dir.** This version differs from training data. Read the matching guide in `node_modules/next/dist/docs/app/` before using any Next API (see AGENTS.md).
- **`cacheComponents: true` + `partialPrefetching: true`** in `next.config.ts`:
  - Rendering is dynamic by default. Cache with the `use cache` directive (with `cacheLife`/`cacheTag`), not with old segment configs. Do not use `export const dynamic`, `revalidate`, `runtime` or `experimental_ppr`; they are removed or incompatible.
  - To guarantee a route stays fully static, export `ensureStatic = 'navigation'` from its page/layout (Server Components only).
  - `params` and `searchParams` are Promises: `const { slug } = await params`.
  - Uncached request data (`cookies()`, `headers()`, `Date.now()`, `Math.random()`) must sit behind `<Suspense>` or the build fails with a "blocking prerender" error. The fix is in `node_modules/next/dist/docs/messages/`.
  - Client state is kept across navigations (React `<Activity>`), so effects re-run when a route becomes visible again.
- **Tailwind CSS v4**, wired via the `@tailwindcss/turbopack` loader in `next.config.ts` (no PostCSS config, no `tailwind.config.js`). Theme tokens are declared in `app/globals.css` with `@theme inline`. Add colors and fonts there as CSS variables, not in a JS config.
- Path alias `@/*` maps to the repo root (e.g. `@/data/projects.json`, `@/lib/data`).
- Fonts: Geist and Geist Mono via `next/font/google`, exposed as `--font-geist-sans` / `--font-geist-mono` (`font-sans`, `font-mono`).
- Design tokens (light/dark pairs from the design guide) are in `app/globals.css`: `background`, `foreground`, `surface`, `border`, `border-strong`, `input`, `muted`, `subtle`, `secondary`, `primary-hover`, `status`, plus type sizes (`text-display`, `text-title`, `text-h2`, …), radii (`rounded-tag/button/card`) and `max-w-page`. Illustrations and always-dark areas (footer, menu, mockups) use Tailwind's `neutral-*` scale.
- Deliberately not used: Framer Motion, GSAP, Three.js. Motion is CSS-only. Icons: `lucide-react` via `components/shared/Icon.tsx`.

## Content lives in JSON, not in components

All portfolio content goes in JSON under `data/` (and Markdown bodies in `content/blog/<slug>.md`). Components only render it. To change text, a project or a link, edit the JSON. Never hard-code content in TSX. Page and section copy lives in `data/pages.json`.

```
data/
  site.json          brand, name, production url, email, location, availability, resumeUrl, SEO defaults
  navigation.json    header, mobile menu and footer links
  pages.json         headings and copy per page/section
  about.json  stats.json  services.json  process.json  experience.json  education.json
  technologies.json  social-links.json  testimonials.json (genuine only; empty = hidden)
  projects.json      { categories, projects } in display order; featured: true for the home page
  blog.json          { categories, posts } metadata; body = content/blog/<slug>.md
lib/
  types.ts           TypeScript types for every JSON file, the single source of truth for the shapes
  data.ts            typed loaders (getSite(), getProjects(), getProjectBySlug(), …) + build-time integrity checks
  blog.ts            reads and renders Markdown (marked), headings for the TOC, reading time ('use cache')
  links.ts           project link key -> label / aria / badge or button style
  contact-schema.ts  zod schema shared by ContactForm and the server action
```

Rules:
- Import JSON **only** through `lib/data.ts`. Components never import `data/*.json` directly.
- When you add a field to a JSON file, update `lib/types.ts` in the same change. Mark optional fields `?` and leave them out of the JSON; do not use `""` or `null` placeholders. Optional sections hide when their data is missing.
- Data is read at build time in Server Components. No `fetch` and no client-side loading of this data. Client components (filters, menu, gallery, form) receive server-rendered nodes or plain props.
- Dates are ISO strings (`"2024-03"`, `"2026-11-18"`); format them in the UI with `lib/format.ts`.

### Projects (`data/projects.json`)

See the `Project` type in `lib/types.ts`. Key points:
- `slug` is unique, kebab-case and stable (the URL). `type` (`mobile` | `web` | `website` | `ai`) picks the case-study layout; `categories` drives the filters.
- Without images, cards/heroes use drawn mockups (`visual`). Real images go in `public/projects/<slug>/` as `.webp`/`.avif` with `width`/`height` in the JSON.
- `links` keys are optional; render only present keys, mapped in `lib/links.ts`. Store links use the official badges in `public/badges/` (never restyle them).
- External links: `target="_blank" rel="noopener noreferrer"` and an accessible name that says the destination.

### Routing gotchas (Next 16.5 + Cache Components)

- Root layout exports `ensureStatic = 'navigation'`: every route must stay fully static.
- Dynamic pages read `params` inside a `<Suspense>` child (`DetailSkeleton` fallback), otherwise instant-navigation validation errors. `generateStaticParams` alone does not fix that.
- Because detail pages stream, `notFound()` there can only send a 200 + noindex; `proxy.ts` checks slugs first to return real 404s. Add new dynamic sections to its matcher.
- The contact form uses a server action; delivery is configured by env vars (see `.env.example`). Never fake success.

## UI guidelines

**Do**
- Use Server Components by default. Add `"use client"` only to the smallest leaf that needs interaction (mobile menu, filters, screenshot lightbox, contact form).
- Design mobile first (base classes first, then `sm:`/`md:`/`lg:`). Check at 360px, 768px and 1280px. Keep text in a readable column (`max-w-prose` / `max-w-3xl`).
- Support dark mode (system preference) with the CSS variables in `globals.css` (`bg-background text-foreground`) plus `dark:` variants. Every new color must work in both themes.
- Use semantic HTML: one `<h1>` per page, ordered headings, `<nav>`, `<main>`, `<section aria-labelledby>`, `<footer>`. Use `<Link>` for internal routes and `<a>` for external ones.
- Accessibility: visible `focus-visible:` rings, WCAG AA contrast, real `alt` text that describes the screenshot, and tap targets of at least 44px.
- Wrap animations in `motion-safe:` / respect `prefers-reduced-motion`. Keep transitions subtle (150–300ms, opacity/transform only).
- Use `next/image` for all images and `priority` only on the above-the-fold hero/avatar. Use `next/font` for fonts.
- SEO: real `metadata` in `layout.tsx` (with a `title.template`), `generateMetadata` per project page from the JSON, Open Graph images, `app/sitemap.ts` and `app/robots.ts` built from the data. The guides are in `node_modules/next/dist/docs/app/getting-started/metadata-and-og-images.md` and `guides/json-ld.md`.
- Keep a consistent spacing scale (multiples of 4 via Tailwind defaults), a single accent color defined as a theme token, and one card style reused for all project tiles.
- Build reusable pieces in `components/` (`ProjectCard`, `ProjectLinks`, `SectionHeader`, `Tag`, `FilterGrid`, `ButtonLink`). Keep page files thin.

**Don't**
- Don't hard-code content, URLs or the user's contact details in components (see the JSON rules above).
- Don't add a UI or animation library, CSS-in-JS or a Tailwind config file without asking. Plain Tailwind v4 is the default.
- Don't use raw `<img>`, inline `style` for colors or arbitrary hex values scattered in `className`. Add a theme token instead.
- Don't fetch portfolio data on the client, or add `useEffect` for something that can render on the server.
- Don't use layout-shifting patterns: images without dimensions, fonts loaded from `<link>` tags, or content that pops in after hydration.
- Don't open internal links in new tabs. Don't use `<div onClick>` for navigation.
- Don't leave template leftovers (Vercel/Next logos in `public/`, "Create Next App" metadata) in shipped pages.
