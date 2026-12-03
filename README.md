# joearmani.com

Personal website and blog built with [Astro](https://astro.build) and deployed on [Cloudflare Workers](https://developers.cloudflare.com/workers/) with static assets.

## Stack

- **Framework:** Astro 6 (static output, zero runtime JS by default)
- **Styling:** Vanilla CSS with custom properties (`src/styles/global.css`), light default with dark toggle
- **Fonts:** IBM Plex Serif, IBM Plex Sans, JetBrains Mono (self-hosted WOFF2 + TTF for OG cards)
- **Diagrams & OG Cards:** Theme-aware inline SVG components (`--dg-*` tokens), Satori + `@resvg/resvg-js` OG cards, and `npm run export:diagrams` for 2x PNG exports
- **Newsletter:** [Buttondown](https://buttondown.com)
- **Comments:** [Giscus](https://giscus.app) (GitHub Discussions)
- **Content:** Markdown / MDX via Astro Content Collections
- **Deployment:** Cloudflare Worker custom domains with a `www -> apex` redirect

## Development

```bash
npm install
npm run dev            # localhost:4321
npm run build          # static build to dist/
npm run check          # Astro type and content checks
npm run lint:content   # editorial and voice lint checks (--strict)
npm test               # source + internal link validation
```

## Project Structure

```
content/
  blog/          # Published and draft blog posts (.md / .mdx)
  projects/      # Project case studies (.md)
src/
  components/    # Nav, Hero, PostCard, ProjectCard, Subscribe, inline-SVG diagrams, etc.
  data/          # Structured data (e.g. src/data/now.ts)
  layouts/       # BaseLayout, PostLayout
  pages/         # Routes: /, /blog, /projects, /uses, /about, /subscribe, /now, /og/*
  styles/        # global.css (design system, both themes, diagram tokens)
  utils/         # Dates and OG image generation
scripts/         # lint-content.mjs, export-diagrams.mjs
public/          # Fonts, images, security _headers, llms.txt, robots.txt, favicon.svg
tests/           # site.test.js and links.test.js
worker/          # Cloudflare Worker entry for www -> apex host normalization
```

## Deployment

- `npm run build` generates the static site into `dist/`
- `npx wrangler deploy` publishes the Worker and static assets
- `worker/index.js` permanently redirects `https://www.joearmani.com/*` to `https://joearmani.com/*`
- `wrangler.jsonc` owns the apex, `www`, and `workers.dev` routes
