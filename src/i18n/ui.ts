// Every word on the site lives here, once per language.
// Pages and components never hard-code copy; they call t(locale)('key').
import { getRelativeLocaleUrl } from 'astro:i18n';

export const locales = ['en', 'zh'] as const;
export type Locale = (typeof locales)[number];

export const htmlLang: Record<Locale, string> = { en: 'en', zh: 'zh-Hant' };

export const ui = {
  en: {
    'meta.title': 'Sonla Marketing — Brand strategy, content and execution, Vancouver',
    'meta.description':
      'Sonla Marketing is a Vancouver agency for brand strategy, integrated marketing, web, video, design and social. Plans that ship, held to the numbers they were built for.',
    'nav.work': 'Work',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.lang': 'Language',
    'cta.start': 'Start a project',
    'cta.work': 'See our work',
    'hero.eyebrow': 'Sonla Marketing Ltd. · Vancouver, BC',
    'hero.l1': 'Brand is so much more',
    'hero.l2': 'than what people see.',
    'hero.l3': 'It’s how you make them ',
    'hero.l3.gilt': 'feel.',
    'hero.lede':
      'Strategy, design, content and execution under one roof. We turn brand goals into plans that ship, then hold ourselves to the numbers they were built for.',
    'slogan.1': 'Innovation starts here.',
    'slogan.2': 'Branding beyond boundaries.',
    'flip.1': 'Strategy-led.',
    'flip.2': 'Content-driven.',
    'flip.3': 'Results-focused.',
    'metrics.head': 'What we hold ourselves to',
    'closer.big': 'Let’s make your mark.',
    'closer.email': 'Email',
    'closer.studio': 'Studio',
    'closer.studio.value': 'Vancouver, British Columbia',
    'closer.social': 'Social',
    'foot.copy': '© 2026 Sonla Marketing Ltd.',
  },
  zh: {
    'meta.title': 'Sonla Marketing 行銷事務所 — 品牌策略、內容與執行，溫哥華',
    'meta.description':
      'Sonla Marketing 是溫哥華的行銷事務所，提供品牌策略、整合行銷、網站、影像、設計與社群經營。把品牌目標變成真的會交付的計畫，並對成效負責。',
    'nav.work': '作品',
    'nav.services': '服務',
    'nav.about': '關於',
    'nav.contact': '聯絡',
    'nav.lang': '語言',
    'cta.start': '開始合作',
    'cta.work': '看我們的作品',
    'hero.eyebrow': 'Sonla Marketing Ltd. · 溫哥華',
    'hero.l1': '品牌遠不只是',
    'hero.l2': '人們看見的樣子。',
    'hero.l3': '而是你讓他們',
    'hero.l3.gilt': '感受到什麼。',
    'hero.lede':
      '策略、設計、內容與執行，一站到底。我們把品牌目標變成真的會交付的計畫，並且對它當初設定的數字負責。',
    'slogan.1': 'Innovation starts here.',
    'slogan.2': 'Branding beyond boundaries.',
    'flip.1': '策略先行。',
    'flip.2': '內容驅動。',
    'flip.3': '結果導向。',
    'metrics.head': '我們對自己的要求',
    'closer.big': '一起留下你的印記。',
    'closer.email': '信箱',
    'closer.studio': '據點',
    'closer.studio.value': '加拿大 卑詩省 溫哥華',
    'closer.social': '社群',
    'foot.copy': '© 2026 Sonla Marketing Ltd.',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function t(locale: Locale) {
  return (key: UiKey): string => ui[locale][key] ?? ui.en[key];
}

// The six services, in the order they appear everywhere on the site.
export const services: Record<Locale, string[]> = {
  en: ['Brand Strategy', 'Integrated Marketing', 'Website Development', 'Video Production', 'Graphic Design', 'Social Media'],
  zh: ['品牌策略', '整合行銷', '網站開發', '影像製作', '平面設計', '社群經營'],
};

// The four numbers every engagement is measured on. Funnel order.
export const metrics: Record<Locale, { h: string; p: string }[]> = {
  en: [
    { h: 'Reach', p: 'Who actually saw it, not who could have.' },
    { h: 'Engagement rate', p: 'Whether they stayed, or scrolled straight past.' },
    { h: 'Cost per acquisition', p: 'What one real customer costs, end to end.' },
    { h: 'Return on ad spend', p: 'What every dollar sent out came back as.' },
  ],
  zh: [
    { h: '觸及', p: '真的看到的人，不是可能看到的人。' },
    { h: '互動率', p: '他們留下來了，還是直接滑過去。' },
    { h: '每次獲客成本', p: '一個真實客戶，從頭到尾花了多少。' },
    { h: '廣告投報率', p: '每一塊錢送出去，回來多少。' },
  ],
};

// Given the current pathname, the same page in each language.
export function localePaths(pathname: string) {
  const base = pathname.replace(/^\/zh(\/|$)/, '/').replace(/^\//, '');
  return {
    en: getRelativeLocaleUrl('en', base),
    zh: getRelativeLocaleUrl('zh', base),
  };
}

export const contact = {
  email: 'info@sonla-marketing.com',
  instagram: 'https://www.instagram.com/sonla.marketing/',
  instagramHandle: '@sonla.marketing',
};
