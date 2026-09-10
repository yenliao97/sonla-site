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
    'closer.story': 'Sonla is Taiwanese for “hell yeah”. It is the sound a client makes when the numbers come in.',
    'closer.big': 'Let’s make your mark.',
    'closer.email': 'Email',
    'closer.studio': 'Studio',
    'closer.studio.value': 'Vancouver, British Columbia',
    'closer.social': 'Social',
    'sec.services': 'What we do',
    'sec.services.lede': 'Six disciplines, one team. Pick a line to see what it covers.',
    'sec.work': 'Selected work',
    'sec.work.lede': 'Three case studies are being prepared. Until they are up, ask and we will walk you through them.',
    'sec.work.soon': 'In preparation',
    'sec.clients': 'Trusted by',
    'sec.about': 'Founder',
    'founder.name': 'Yen Liao',
    'founder.role': 'Founder & lead strategist',
    'founder.p1':
      'Sonla was founded by Yen Liao, a digital marketing and brand strategist with a background in sociology. Yen pairs rigorous social-science research training with marketing and commercial judgement, and has planned brands across industries.',
    'founder.p2':
      'The philosophy is simple: understand what the client actually needs and what the market will actually reward. Small business or large brand, every plan is tailored, and every dollar is expected to show up in a result.',
    'founder.track': 'Track record',
    'founder.more': 'Full profile',
    'meta.founder.title': 'Yen Liao — Founder, Sonla Marketing',
    'meta.founder.description':
      'Yen Liao is the founder and lead strategist of Sonla Marketing in Vancouver: brand strategist, filmmaker, Communication Officer of Mensa International.',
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
    'closer.story': 'Sonla 來自台語的「爽啦」。那是客戶看到成果時發出的聲音。',
    'closer.big': '一起留下你的印記。',
    'closer.email': '信箱',
    'closer.studio': '據點',
    'closer.studio.value': '加拿大 卑詩省 溫哥華',
    'closer.social': '社群',
    'sec.services': '我們做什麼',
    'sec.services.lede': '六個專業，一個團隊。點一行看它包含什麼。',
    'sec.work': '精選作品',
    'sec.work.lede': '三個案例正在整理中。上線之前，直接問我們，我們帶你看。',
    'sec.work.soon': '準備中',
    'sec.clients': '合作對象',
    'sec.about': '創辦人',
    'founder.name': 'Yen Liao', // TODO Yen: 中文名要放的話填在這裡
    'founder.role': '創辦人・首席策略',
    'founder.p1':
      'Sonla Marketing 的創辦人 Yen Liao 是一名具有社會學背景的數位行銷與品牌策略專家。社會科學扎實的研究訓練，配合行銷學養成的策劃能力和市場商業的敏感度，讓 Yen 在品牌規劃與策略上累積了跨產業的經驗。',
    'founder.p2':
      'Yen 的行銷理念很簡單：先理解客戶真正需要什麼、市場真正會回報什麼。無論是中小企業還是大型品牌，每一份計畫都量身訂做，每一分投入都要看得到成效。',
    'founder.track': '經歷',
    'founder.more': '完整介紹',
    'meta.founder.title': 'Yen Liao — Sonla Marketing 創辦人',
    'meta.founder.description':
      'Yen Liao 是溫哥華 Sonla Marketing 的創辦人與首席策略：品牌策略、影像創作，Mensa International 的 Communication Officer。',
    'foot.copy': '© 2026 Sonla Marketing Ltd.',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function t(locale: Locale) {
  return (key: UiKey): string => ui[locale][key] ?? ui.en[key];
}

// The six services, in the order they appear everywhere on the site.
// blurb: one sentence on what it is for. items: what the client actually receives.
export type Service = { name: string; blurb: string; items: string[] };
export const serviceDetails: Record<Locale, Service[]> = {
  en: [
    { name: 'Brand Strategy', blurb: 'Positioning, audience and message, decided before a single asset is made.',
      items: ['Positioning and audience research', 'Messaging and tone of voice', 'Brand guidelines'] },
    { name: 'Integrated Marketing', blurb: 'One plan across paid, owned and earned channels, so every channel pulls the same way.',
      items: ['Campaign planning', 'Paid media on Google and Meta', 'Reporting against the numbers we agreed'] },
    { name: 'Website Development', blurb: 'Fast, bilingual sites you can edit yourself, built to be found.',
      items: ['Design and build', 'English and Traditional Chinese', 'SEO and analytics set-up'] },
    { name: 'Video Production', blurb: 'From script to final cut, for ads, social and the long form.',
      items: ['Concept and script', 'Shooting and editing', 'Cut-downs for every platform'] },
    { name: 'Graphic Design', blurb: 'Identity, print and digital, held to the brand book.',
      items: ['Logo and identity', 'Print and packaging', 'Social and ad creative'] },
    { name: 'Social Media', blurb: 'Calendar, content and community, run week after week.',
      items: ['Content calendar', 'Copy, design and short video', 'Community and inbox'] },
  ],
  zh: [
    { name: '品牌策略', blurb: '在做出任何一件素材之前，先把定位、受眾與訊息定下來。',
      items: ['定位與受眾研究', '訊息架構與品牌語氣', '品牌規範手冊'] },
    { name: '整合行銷', blurb: '付費、自有、口碑三種管道一份計畫，讓每個管道往同一個方向出力。',
      items: ['活動企劃', 'Google 與 Meta 廣告投放', '對照約定數字的成效報告'] },
    { name: '網站開發', blurb: '快、雙語、你自己改得動，而且做給搜尋引擎找得到。',
      items: ['設計與建置', '英文與繁體中文', 'SEO 與分析工具設定'] },
    { name: '影像製作', blurb: '從腳本到成片，廣告、社群與長片都做。',
      items: ['概念與腳本', '拍攝與剪輯', '各平台版本剪輯'] },
    { name: '平面設計', blurb: '識別、印刷與數位，全部照品牌手冊走。',
      items: ['Logo 與識別系統', '印刷與包裝', '社群與廣告素材'] },
    { name: '社群經營', blurb: '排程、內容與社群互動，一週一週穩定經營。',
      items: ['內容排程', '文案、設計與短影音', '社群互動與私訊'] },
  ],
};
export const services: Record<Locale, string[]> = {
  en: serviceDetails.en.map((s) => s.name),
  zh: serviceDetails.zh.map((s) => s.name),
};

// Selected work. Empty until Yen supplies case studies; the cards below are
// honest placeholders that say so on the page.
// stat: the one line of result that earns the card. No stat = still in preparation.
export type Work = { title: string; tag: string; stat?: string; href?: string };
export const work: Record<Locale, Work[]> = {
  en: [
    { title: 'Ontario Counterattack', tag: 'YouTube · end-to-end production',
      stat: 'Monetized in two weeks. Four million views in six months.' },
    { title: 'Case study two', tag: 'Brand & web' },
    { title: 'Case study three', tag: 'Editorial design' },
  ],
  zh: [
    { title: '翁達瑞的逆襲', tag: 'YouTube・全權製作',
      stat: '兩週達成 YPP 營利資格，半年累積四百萬觀看。' },
    { title: '案例二', tag: '品牌與網站' },
    { title: '案例三', tag: '刊物排版' },
  ],
};

// Client names. The section renders only when this has entries.
export const clients: string[] = [];

// Founder credentials, newest first. `when` is shown as written; an en dash
// after a year means ongoing. Facts confirmed by Yen 2026-09-09:
// film award 2026 · Mensa since 2024 (still) · EGB 2024 (ended) · AMA 2023, North America.
export type Credential = { when: string; what: string; detail: string };
export const credentials: Record<Locale, Credential[]> = {
  en: [
    { when: '2026', what: 'Vancouver Taiwanese Film Festival',
      detail: 'Top three in the short film competition, for a documentary Yen filmed.' },
    { when: '2024–', what: 'Mensa International · Mensa Vancouver',
      detail: 'Communication Officer of Mensa International, leading communications across national groups in more than 90 countries. Vice President of Mensa Vancouver.' },
    { when: '2024', what: 'EntrepreneurGiveBack Movement',
      detail: 'Led the movement for a nonprofit, with measurable results and lasting social impact.' },
    { when: '2023', what: 'American Marketing Association collegiate case competition',
      detail: 'Second place in North America for an integrated marketing plan for The Wall Street Journal, ahead of Ivy League teams.' },
  ],
  zh: [
    { when: '2026', what: 'Vancouver Taiwanese Film Festival',
      detail: '短片競賽前三名，紀錄片由 Yen 親自拍攝。' },
    { when: '2024–', what: 'Mensa International・Mensa Vancouver',
      detail: 'Mensa International 的 Communication Officer，領導超過 90 個國家在地組織的國際溝通；同時擔任 Mensa Vancouver 副會長。' },
    { when: '2024', what: 'EntrepreneurGiveBack Movement',
      detail: '為非營利組織主導這項運動，取得顯著成果並留下正面的社會影響。' },
    { when: '2023', what: '全美行銷協會（AMA）大學行銷企劃競賽',
      detail: '為《華爾街日報》規劃整合行銷計畫，獲北美第二名，擊敗常春藤名校。' },
  ],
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

// The root of a language: '/' for English, '/zh/' for Chinese.
export function localeRoot(locale: Locale) {
  return getRelativeLocaleUrl(locale, '');
}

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
