// @ts-check
import { defineConfig, envField, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import cloudflare from '@astrojs/cloudflare';

// Brand typography, self-hosted at build time (no Google Fonts request at runtime).
// Display: Bodoni Moda stands in for the CIS's Bodoni Seventy Two.
// Interface: Jost stands in for the CIS's Futura (FONT1).
// Chinese: Noto Sans TC / Noto Serif TC come from Google Fonts on the /zh/ pages only
// (see layouts/Base.astro) — CJK is served in ~150 unicode-range slices, and inlining
// those declarations here put 500 KB into every page's <head>.
const google = fontProviders.google();

export default defineConfig({
  site: 'https://www.sonla-marketing.com',

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    routing: { prefixDefaultLocale: false },
  },

  fonts: [
    { name: 'Bodoni Moda', cssVariable: '--font-bodoni', provider: google,
      weights: [400, 500, 700], styles: ['normal', 'italic'], subsets: ['latin'] },
    { name: 'Jost', cssVariable: '--font-jost', provider: google,
      weights: [400, 500], styles: ['normal'], subsets: ['latin'] },
  ],

  // The brief form's runtime configuration. Secrets live in Cloudflare Pages
  // (Settings → Environment variables) and, locally, in .env — see .env.example.
  env: {
    schema: {
      INQUIRY_TO: envField.string({ context: 'server', access: 'public', optional: true, default: 'info@sonla-marketing.com' }),
      INQUIRY_FROM: envField.string({ context: 'server', access: 'public', optional: true, default: 'Sonla Marketing <website@sonla-marketing.com>' }),
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      TURNSTILE_SECRET_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      NOTION_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
      NOTION_LEADS_DB: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  vite: { plugins: [tailwindcss()] },
  adapter: cloudflare(),
});