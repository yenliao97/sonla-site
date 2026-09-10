## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Operating this site (added 2026-09-10, after launch)

- **Live**: https://www.sonla-marketing.com — Cloudflare Worker `sonla-site` under the info@sonla-marketing.com account, custom domains on apex and www. Static Astro output plus one on-demand route, `src/pages/api/inquiry.ts`.
- **Dev**: `npm run dev` (port 4321; the desktop launch config is `sonla-preview` in `~/Desktop/.claude/launch.json`). Build gate: `npm run build` must print `Complete!`.
- **Deploy**: `npm run build && npx wrangler deploy`. Wrangler reads the build-generated `dist/server/wrangler.json`, so rebuild after any change to `wrangler.jsonc`. Keep `workers_dev: true` explicit — it defaults off once `routes` exist.
- **Secrets** (never in the repo): `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, `NOTION_TOKEN`. Yen pastes them himself with `scripts/put-secrets.sh` (or `npx wrangler secret put NAME`); each upload publishes a new Worker version, no redeploy needed. `npx wrangler secret list` shows names only. The public Turnstile site key lives in `.env` as `PUBLIC_TURNSTILE_SITE_KEY` (git-ignored, baked in at build). `NOTION_LEADS_DB` is a plain var in `wrangler.jsonc`.
- **Form path**: `/contact/` → Turnstile (Managed widget "sonla-site inquiry form") → `POST /api/inquiry` → Resend (from `website@sonla-marketing.com`, to `info@`, reply-to the sender) → Notion "SONLA - Leads DB" (new row, Status New). Astro's CSRF check rejects a curl POST without an `Origin` header with 403 — expected. Rejection reasons are logged; watch them with `npx wrangler tail sonla-site --format json`.
- **Copy**: everything is in `src/i18n/ui.ts` — one dictionary with `en` and `zh` keys, plus the `work`, `credentials`, `certifications`, `disciplines`, `process` and form option lists. Chinese is Traditional, Taiwan usage; the founder's Chinese name is deliberately absent.
- **Assets**: client logos in `src/data/clients.json` and `public/brand/clients/`; case images under `public/work/<slug>/` (JPEG, 1800 px wide, e.g. `poster-1800.jpg`); brand marks in `public/brand/`.
- **Adding a case**: drop the images in `public/work/<slug>/`, add one entry to `work` in `ui.ts` for both locales (title, stat, image, alt, href, optional figures/marks/bg), build, deploy, commit, push. The Work grid is six columns; a `wide` card spans three.
- **Fonts**: Bodoni Moda and Jost are self-hosted through the Astro Fonts API. Noto Sans/Serif TC load from a Google Fonts `<link>` on zh routes only — do not self-host CJK through the Fonts API (it inlines 516 @font-face rules, 514 KB of head).
- **Styles and motion**: all component styles in `src/styles/site.css` (brand tokens at the top); interaction in `src/scripts/stage.js` (menu, cursor, star field, flip, marquee) and `src/scripts/inquiry.js` (form submit).
- **Git**: `origin` is github.com/yenliao97/sonla-site (private). Commit after each shipped change and push.
- **Decisions and history** live outside the repo, in the Obsidian vault: `900-TrinityForce/projects/SONLA Website Rebuild/project-log.md`.
