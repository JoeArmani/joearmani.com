# AGENTS.md — joearmani.com

Engineering and content contract for automated sessions working in `joearmani.com`.

## Commands

- Dev server: `npm run dev` (`localhost:4321`)
- Site & link tests: `npm test` (`tests/site.test.js` + `tests/links.test.js`)
- Content linter (strict): `npm run lint:content`
- Astro type & content checks: `ASTRO_TELEMETRY_DISABLED=1 npm run check`
- Static build: `ASTRO_TELEMETRY_DISABLED=1 npm run build`
- Diagram 2x PNG export: `npm run export:diagrams -- --post <slug>`

## Stack & Design System

- **Astro 6** static output (`output: "static"`) with vanilla CSS in [src/styles/global.css](src/styles/global.css). No Tailwind.
- **Themes:** Crisp stone paper light mode default (`#F8F8F6`, `#181816` ink, `#B54B1A` terracotta accent) and warm obsidian dark mode (`#141311`, `#EDE9E1` ink, `#E27D4B` terracotta accent).
- **Fonts:** Self-hosted `IBM Plex Serif` (`400`/`500`/`600` weights for display and headings), `IBM Plex Sans` (body), and `JetBrains Mono` (`400`/`500` weights for metadata and code) in `public/fonts/`. `public/_headers` enforces `font-src 'self'`, so never add external font CDNs.
- **Diagrams:** Theme-aware inline SVG components under `src/components/diagrams/` using `--dg-*` CSS custom properties, explicit `<title>` + `<desc>`, and `"How to read this diagram."` prose walkthroughs.
- **OG Images:** Generated at build time via Satori + `@resvg/resvg-js` in `src/utils/og-image.ts` and `src/pages/og/`.

## Editorial & Voice Guardrails

- Write plain, direct engineering prose anchored in concrete systems, commits, numbers, or failure modes.
- Lead with the plain-English problem before technical terms so junior devs, PMs, and senior engineers alike read effortlessly; avoid first-person lecturing (`"Notice what's..."`), stiff `", yet "` connectors, rhetorical `"Whether you're X or Y..."` audience sweeps, diagram-shape jargon (`"chamfered"`) in prose, and overusing AI crutch nouns (`invariants`, `primitives`, `orchestration`, `deterministic`). State concrete scope inventories once near the top and refer naturally (`"across my repos"`) afterward rather than parroting fact-sheet strings.
- Use natural contractions (`I'm`, `it's`, `don't`) and complete 2–5 sentence paragraphs by default.
- Avoid stacked `"Not X. It's Y."` reframes, staccato fragment streaks, rhetorical question chains, trailing participial tails (`", ensuring..."`, `", highlighting..."`), copula avoidance (`"serves as"` instead of `"is"`), performative anti-hype slogans (`"what actually works"`, `"outside a demo"`, `"hype cycle"`), and inflated phrasing (`"load-bearing"`, `"AI-powered"`).
- **Em-dash (`—`) limit:** `0` in frontmatter descriptions, project pages, UI copy, and short-form metadata; `0–2` max across long-form blog posts (prefer `0`).
- **Draft safety:** Keep unpublished posts at `draft: true`. Never flip `draft: false` without explicit user approval.

## Factual & Privacy Boundaries

- **CourtMix:** Exact verified pipeline phrasing is `AI extraction + independent verification, with human approval on merges and hard-to-undo changes`. Never claim human verification of every individual listing, and never mention retired discovery sources (e.g., Google Places), dedup/private-lot thresholds, ranking/paid-placement rules, or unlaunched features/states.
- **Email pipeline post:** Keep company/client names anonymized (`"my consulting company"` / `"a B2B software engineering and cloud consulting firm"`) and maintain the `~450` emails/week (`~90`/day) and `~15 minutes` daily review figures.
- **OpenClaw:** Always frame strictly as Joe's personal OpenClaw setup, never as upstream contributor work.
- **NCI:** Cite role as `National Cancer Institute` / `Connect for Cancer Prevention Study` (`via Cirrus Lake Solutions`). Never disclose internal schemas, architectures, or participant details.
- **Public omissions:** Omit `4.0 GPA` and `Summa Cum Laude` everywhere public; omit `"Senior"` in short-form headers/bios; keep private systematic trading tooling brief and free of strategy/signal details; never mention or link staged `Peak to Peak Systems` (`staging.peaktopeaksystems.com`) until launched on `main`.
