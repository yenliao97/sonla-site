// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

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
      weights: [200, 300, 400, 500], styles: ['normal'], subsets: ['latin'] },
  ],
  vite: { plugins: [tailwindcss()] },
});
