# Design guide

The approved visual design for the portfolio. Use it as the reference when building pages.

- `sample.png`: the original inspiration (monochrome, minimal, modern).
- `portfolio-design.pdf`: every screen as a PDF (cover + 12 screens). Each page is one full-length screen, so it is best viewed on screen rather than printed.
- `canvas/`: export of the design canvas, one file per screen.
- Live canvas (view, comment, click through in Play): https://claude.ai/artifact/35uwTkM5GZA6xqQv7zTQ6w

The `.dc.html` files are the canvas's source format. They need the canvas runtime (`support.js`), so they won't render if you open them directly in a browser. Read them as markup and style references, or view them on the live canvas.

## Screens

| File | Screen |
| --- | --- |
| `Foundations.dc.html` | Tokens: light/dark colors, type scale, buttons, chips, inputs, spacing, radii |
| `Header.dc.html` | Shared header (`active` prop highlights the current page) |
| `Footer.dc.html` | Shared dark footer |
| `ProjectCard.dc.html` | The single project card, with thumbnail variants: `phone`, `voice`, `laptop`, `browser`, `ai` |
| `Main.dc.html` | 01 Home: hero + orbit, stats, four domains, featured projects, CTA |
| `Work.dc.html` | 02 Work: filters All / Mobile Apps / Web Apps / Websites / AI |
| `ProjectMobile.dc.html` | 03a Project detail for mobile apps (phone mockups, store links, screens strip) |
| `ProjectWeb.dc.html` | 03b Project detail for web, website and AI projects (browser frame, how-it-works steps) |
| `About.dc.html` | 04 About: bio, photo, experience timeline, process |
| `Stack.dc.html` | 05 Tech stack, grouped by category |
| `Blog.dc.html` | 06 Blog (optional, not in the data model yet) |
| `Contact.dc.html` | 07 Contact: project-type chips, form, success state |
| `MobileHome.dc.html`, `MobileMenu.dc.html`, `MobileProject.dc.html` | 390 px phone views |
| `canvas.json` | Canvas layout (positions and sizes of the frames) |

## Design tokens (for `app/globals.css`)

| Token | Light | Dark |
| --- | --- | --- |
| background | `#FFFFFF` | `#0A0A0A` |
| surface | `#F5F5F5` | `#171717` |
| border | `#EAEAEA` | `#262626` |
| foreground | `#0A0A0A` | `#FAFAFA` |
| muted | `#525252` | `#A3A3A3` |
| subtle | `#6B6B6B` | `#8F8F8F` |
| primary-hover | `#262626` | `#E5E5E5` |
| status (available dot) | `#16A34A` | `#22C55E` |

- Fonts: Geist (UI and headings), Geist Mono (eyebrow labels, tags, metadata).
- Display headline 104 px / 0.95 / −0.045em, weight 700. Section headings 56 px, −0.035em.
- Eyebrows: Geist Mono 12 px, uppercase, letter-spacing 0.14em.
- Radii: tag 6, button 10, card 18, chip fully rounded. Buttons are 48 px tall.
- Content width: 1200 px max with 24 px side padding.

## Placeholders

Project names (Pulse, Ledger, Forma, Atlas, Harbor & Co., Echo), every value in `[brackets]`, contact details and the stack list are sample content. In the build they come from `data/*.json`.
