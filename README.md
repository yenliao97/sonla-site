# sonla-site

The website for Sonla Marketing Ltd., replacing the Canva site at sonla-marketing.com.
Astro 7, static output, two languages, deployed to Cloudflare Pages.

## Run it

```bash
npm run dev        # http://localhost:4321  (EN)  ·  /zh/  (中文)
npm run build      # writes dist/
npm run preview    # serves dist/
```

## Where things live

| You want to change… | Go to |
|---|---|
| Any word on the site, in either language | `src/i18n/ui.ts` — one dictionary, keys shared by both languages |
| Colours, fonts, spacing, or the look of any section | `src/styles/site.css` — one file, sections in page order |
| The fonts themselves | `astro.config.mjs` → `fonts` (self-hosted at build; nothing loads from Google at runtime) |
| The structure of a section | `src/components/<Section>.astro` — markup only, no copy, no styles |
| What moves (stars, cursor, marquee, flip) | `src/scripts/stage.js` |
| A page | `src/pages/index.astro` (EN) and `src/pages/zh/index.astro` (中文) — same components, different locale |
| Logos, key visual, favicon | `public/brand/`, `public/favicon.svg` |

## Conventions

- **Copy never lives in a component.** Components call `t(locale)('key')`. Add a key to both languages or the build falls back to English.
- **Styles never live in a component.** All CSS is in `site.css` so any rule can be found with one search. Chinese-specific rules sit under `html[lang="zh-Hant"]`.
- **Routes are the language switch.** `/` is English, `/zh/` is Traditional Chinese. `localePaths()` in `ui.ts` gives the counterpart URL for any page.
- **Motion respects the visitor.** Everything in `stage.js` checks `prefers-reduced-motion` and `pointer: fine`.

## History

`_prototype/hero-v6.html` is the single-file prototype the site was ported from (2026-09-09). Keep it for reference; do not edit it.
