# Kirankumar KR — Developer Portfolio

A personal portfolio site built from scratch with Angular. Single scrolling page with a
dark/light theme, scroll-triggered reveal animations, a typewriter role rotator, a
categorised skills grid, and live GitHub + LeetCode activity calendars.

**Live:** https://kirankumarkr5901.github.io/kirankr-portfolio/

---

## Features

| Feature | Notes |
| --- | --- |
| **Dark / light theme** | Toggled from the navbar, persisted to `localStorage`, applied as a `data-theme` attribute that swaps a set of CSS custom properties. |
| **Scroll-spy navigation** | An `IntersectionObserver` tracks which section is in view and highlights the matching nav link. |
| **Scroll reveal** | A reusable directive fades elements in the first time they enter the viewport, with optional stagger. No animation library. |
| **Typewriter hero** | Cycles through roles character-by-character; exposes the full list to screen readers as one clean string. |
| **Live experience counter** | Total experience is computed from a start date at runtime, so it never goes stale. |
| **Skills grid** | Grouped by category with brand icons bundled at build time via `simple-icons`; falls back to a text badge for brands the library doesn't ship. |
| **Contribution calendars** | GitHub and LeetCode activity, pulled from public embed services. |
| **Copy-to-clipboard contact** | Copies the email and confirms with a toast, with a graceful fallback when the Clipboard API is unavailable. |
| **Accessibility** | Honors `prefers-reduced-motion` throughout, visible focus rings, semantic landmarks, ARIA labels on icon-only controls. |

---

## Tech stack

**Framework**
- [Angular](https://angular.dev) 22 — standalone components, signals, new `@if` / `@for` control flow
- TypeScript 6

**Styling**
- SCSS with a custom design-token layer (no CSS framework)
- CSS custom properties for theming, fluid `clamp()` type scale, systematised spacing

**Assets & tooling**
- [`simple-icons`](https://simpleicons.org) — brand SVGs, bundled (no runtime CDN calls)
- Google Fonts — Space Grotesk (display) + Inter (body)
- Vitest for unit tests
- Prettier for formatting

**Deployment**
- GitHub Actions → GitHub Pages

---

## Project structure

```
src/
├── app/
│   ├── core/                          # App-wide singletons
│   │   ├── directives/
│   │   │   └── scroll-reveal.directive.ts
│   │   └── services/
│   │       ├── theme.service.ts       # dark/light state + persistence
│   │       └── scroll-spy.service.ts  # active-section tracking
│   │
│   ├── layout/
│   │   ├── navbar/                    # sticky nav, avatar logo, theme toggle
│   │   └── footer/
│   │
│   ├── sections/                      # One component per page section
│   │   ├── hero/
│   │   ├── about/
│   │   ├── skills/
│   │   ├── experience/
│   │   ├── projects/
│   │   ├── contributions/
│   │   ├── education/
│   │   └── contact/
│   │
│   ├── shared/
│   │   ├── avatar/                    # SVG portrait mark (navbar logo)
│   │   ├── typewriter/                # rotating-text component
│   │   ├── icons/                     # tech icon component + icon map
│   │   ├── models/                    # TypeScript interfaces
│   │   ├── utils/
│   │   │   └── experience.util.ts     # live experience calculation
│   │   └── data/
│   │       └── portfolio-data.ts      # ← all site content lives here
│   │
│   ├── app.ts                         # composes navbar + sections + footer
│   └── app.config.ts
│
├── styles/                            # Global style layer
│   ├── _tokens.scss                   # colors, type scale, spacing, elevation, motion
│   ├── _mixins.scss                   # container, card, button, chip, heading patterns
│   └── _base.scss                     # reset + element defaults
│
├── styles.scss                        # global entry + button primitives
└── index.html

public/                                # favicon set, static assets
```

### Architecture notes

- **Content is fully separated from presentation.** Every section renders from constants
  in `src/app/shared/data/portfolio-data.ts` — profile, experience, skills, projects,
  education, certifications. Updating the site means editing that one file; no component
  needs to be touched.
- **Standalone components throughout.** No NgModules; each component declares its own
  imports.
- **No router.** The site is one scrolling page with anchor links, which keeps hosting on
  a static host trivial — there's only ever one URL to serve.
- **Design tokens over hardcoded values.** Colors, spacing, type sizes, radii, shadows and
  easings are all CSS custom properties defined once in `_tokens.scss`, so theming and
  visual tuning happen in a single place.
- **Shared primitives live globally.** Buttons are global classes rather than per-component
  styles, to avoid emitting byte-identical CSS into every component that uses them.

---

## Getting started

**Prerequisites:** Node.js 20+ (developed on 22) and npm.

```bash
# install dependencies
npm install

# start the dev server → http://localhost:4200
npm start

# production build → dist/portfolio/browser
npm run build

# unit tests
npm test
```

---

## Customising the content

Open `src/app/shared/data/portfolio-data.ts` and edit the exported constants:

| Constant | Controls |
| --- | --- |
| `PROFILE` | Name, title, tagline, location, social/profile links |
| `HERO_ROLES` | The roles cycled by the hero typewriter |
| `ABOUT_TAGLINES`, `FUN_FACTS`, `FUN_QUOTE` | About section copy |
| `EXPERIENCE` | Roles and bullet points |
| `SKILL_CATEGORIES`, `CORE_CONCEPTS` | Skills grid and concept tags |
| `PROJECTS` | Project cards |
| `EDUCATION`, `CERTIFICATIONS` | Education and certification cards |

To add a brand icon for a new skill, add its `simple-icons` export to
`src/app/shared/icons/tech-icon.data.ts` and reference the key via `iconKey`. Skills
without a mapping automatically fall back to a text-initial badge.

To retheme, edit the custom properties in `src/styles/_tokens.scss` — both palettes are
defined there.

---

## License

Personal project. Feel free to read the code for reference.
