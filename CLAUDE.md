# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Personal developer portfolio (about me, projects, project detail pages). Freshly scaffolded from `create-next-app`. `app/page.tsx` and `app/layout.tsx` still hold template content, and the `metadata` title is still "Create Next App". Replace them as the portfolio is built.

## Commands

```bash
npm run dev     # next dev (Turbopack)
npm run build   # production build; also type-checks. Run it to verify changes
npm run start   # serve the production build
npm run lint    # eslint (flat config: next core-web-vitals + typescript)
npx eslint app/page.tsx   # lint a single file
npx tsc --noEmit          # type-check without building
```

No test runner is set up.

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
- Fonts: Geist and Geist Mono via `next/font/google`, exposed as `--font-geist-sans` / `--font-geist-mono`. `globals.css` still sets `body { font-family: Arial }`. Remove that line so `font-sans` (Geist) applies.

## Content lives in JSON, not in components

All portfolio content goes in JSON files under `data/`. Components only render it. To change text, a project or a link, edit the JSON. Never hard-code content in TSX.

```
data/
  profile.json     # name, title, tagline, bio paragraphs, location, avatar, resume URL, contact email, social links
  skills.json      # grouped skills: [{ "category": "Mobile", "items": ["Kotlin", "Swift", ...] }]
  experience.json  # roles: company, title, start/end (YYYY-MM), summary, highlights[]
  projects.json    # list used by project cards and the /projects/[slug] detail pages
lib/
  types.ts         # TypeScript types for every JSON file, the single source of truth for the shapes
  data.ts          # typed loaders: getProfile(), getProjects(), getProjectBySlug(slug), ...
```

Rules:
- Import JSON **only** through `lib/data.ts`, which casts it to the types in `lib/types.ts`. Components never import `data/*.json` directly.
- When you add a field to a JSON file, update `lib/types.ts` in the same change. Keep every entry in a file the same shape. Mark optional fields `?` in the type and leave them out of the JSON; do not use `""` or `null` placeholders.
- Data is read at build time in Server Components. Keep pages static: no `fetch` and no client-side loading of this data.
- Dates are ISO strings (`"2024-03"`); format them in the UI. Keep order deliberate: `projects.json` is in display order, with `featured: true` for the home page.

### Project schema (`data/projects.json`)

```json
{
  "slug": "expense-tracker",
  "title": "Expense Tracker",
  "summary": "One sentence shown on cards.",
  "description": ["Paragraph 1 for the detail page.", "Paragraph 2."],
  "role": "Lead Android Developer",
  "year": "2024",
  "platforms": ["android", "ios", "web"],
  "tech": ["Kotlin", "Jetpack Compose", "Firebase"],
  "featured": true,
  "thumbnail": "/projects/expense-tracker/thumb.webp",
  "screenshots": [
    { "src": "/projects/expense-tracker/1.webp", "alt": "Dashboard with monthly totals", "width": 1080, "height": 2340 }
  ],
  "highlights": ["50k+ downloads", "4.7 rating"],
  "links": {
    "playStore": "https://play.google.com/store/apps/details?id=...",
    "appStore": "https://apps.apple.com/app/id...",
    "website": "https://...",
    "github": "https://github.com/...",
    "caseStudy": "https://...",
    "demo": "https://..."
  }
}
```

- `slug` is unique, kebab-case and stable, because it is the URL. `/projects/[slug]/page.tsx` must use `generateStaticParams` from `getProjects()` and call `notFound()` for unknown slugs.
- `links` keys are all optional. Render a button only for keys that are present. Show nothing for a missing link; never show a disabled button or `#` href. Map each key to its label and icon in one place (e.g. `lib/links.ts`), so a new link type such as `huaweiAppGallery` or `figma` only needs that map plus the type.
- External links: `target="_blank" rel="noopener noreferrer"`, and an accessible name that says the destination ("View Expense Tracker on Google Play"). Use the official store badges for Play Store and App Store, following their brand guidelines; do not restyle them.
- Images go in `public/projects/<slug>/` as `.webp`/`.avif`. Store `width`/`height` in the JSON so `next/image` does not shift layout. Remote images need `images.remotePatterns` in `next.config.ts`.

## UI guidelines

**Do**
- Use Server Components by default. Add `"use client"` only to the smallest leaf that needs interaction (theme toggle, mobile menu, screenshot carousel).
- Design mobile first (base classes first, then `sm:`/`md:`/`lg:`). Check at 360px, 768px and 1280px. Keep text in a readable column (`max-w-prose` / `max-w-3xl`).
- Support dark mode with the CSS variables in `globals.css` (`bg-background text-foreground`) plus `dark:` variants. Every new color must work in both themes.
- Use semantic HTML: one `<h1>` per page, ordered headings, `<nav>`, `<main>`, `<section aria-labelledby>`, `<footer>`. Use `<Link>` for internal routes and `<a>` for external ones.
- Accessibility: visible `focus-visible:` rings, WCAG AA contrast, real `alt` text that describes the screenshot, and tap targets of at least 44px.
- Wrap animations in `motion-safe:` / respect `prefers-reduced-motion`. Keep transitions subtle (150–300ms, opacity/transform only).
- Use `next/image` for all images and `priority` only on the above-the-fold hero/avatar. Use `next/font` for fonts.
- SEO: real `metadata` in `layout.tsx` (with a `title.template`), `generateMetadata` per project page from the JSON, Open Graph images, `app/sitemap.ts` and `app/robots.ts` built from the data. The guides are in `node_modules/next/dist/docs/app/getting-started/metadata-and-og-images.md` and `guides/json-ld.md`.
- Keep a consistent spacing scale (multiples of 4 via Tailwind defaults), a single accent color defined as a theme token, and one card style reused for all project tiles.
- Build reusable pieces in `components/` (`ProjectCard`, `ProjectLinks`, `Section`, `TechBadge`). Keep page files thin.

**Don't**
- Don't hard-code content, URLs or the user's contact details in components (see the JSON rules above).
- Don't add a UI or animation library, CSS-in-JS or a Tailwind config file without asking. Plain Tailwind v4 is the default.
- Don't use raw `<img>`, inline `style` for colors or arbitrary hex values scattered in `className`. Add a theme token instead.
- Don't fetch portfolio data on the client, or add `useEffect` for something that can render on the server.
- Don't use layout-shifting patterns: images without dimensions, fonts loaded from `<link>` tags, or content that pops in after hydration.
- Don't open internal links in new tabs. Don't use `<div onClick>` for navigation.
- Don't leave template leftovers (Vercel/Next logos in `public/`, "Create Next App" metadata) in shipped pages.
