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
    'nav.menu': 'Menu',
    'nav.close': 'Close',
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
    'sec.services.lede': 'Eight disciplines under one strategy. Select a line for scope and deliverables.',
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
    'founder.certs': 'Certifications',
    'founder.more': 'Full profile',
    'meta.founder.title': 'Yen Liao — Founder, Sonla Marketing',
    'meta.founder.description':
      'Yen Liao is the founder and lead strategist of Sonla Marketing in Vancouver: brand strategist, filmmaker, Communication Officer of Mensa International.',
    'contact.title': 'Start a project',
    'contact.lede': 'Tell us what you are trying to do. Within two business days you will have a reply from a person, not a form letter.',
    'contact.next': 'What happens next',
    'contact.step1': 'We read it and reply within two business days.',
    'contact.step2': 'A thirty-minute call to get the brief right.',
    'contact.step3': 'A proposal with scope, timeline and the numbers we will be held to.',
    'contact.direct': 'Prefer email?',
    'f.name': 'Your name',
    'f.company': 'Company or project',
    'f.email': 'Email',
    'f.needs': 'What do you need?',
    'f.needs.hint': 'Pick everything that applies.',
    'f.budget': 'Budget',
    'f.budget.hint': 'Optional. It helps us propose the right size of work.',
    'f.timeline': 'Timeline',
    'f.message': 'Tell us about it',
    'f.message.hint': 'Where you are, where you want to be, anything already decided.',
    'f.submit': 'Send the brief',
    'f.sending': 'Sending…',
    'f.success.h': 'Got it.',
    'f.success.p': 'Your brief is in. We will reply within two business days.',
    'f.error': 'That did not go through. Email us directly and we will pick it up.',
    'f.required': 'Please fill this in.',
    'f.email.invalid': 'That email does not look right.',
    'meta.contact.title': 'Start a project — Sonla Marketing',
    'meta.contact.description': 'Send Sonla Marketing a short brief: what you need, budget, timeline. We reply within two business days.',
    'about.eyebrow': 'About Sonla',
    'about.h1': 'A marketing studio with a Taiwanese name and a Vancouver address.',
    'about.p1':
      'Sonla Marketing Ltd. is a marketing studio driven by passion and creativity. The name is Taiwanese: sonla, “hell yeah”, the sound a client makes when the results come in. That is the partner we set out to be, the one that stays with a brand until it stands out.',
    'about.p2':
      'Every brand has its own character and its own potential. We find it through research and a precise read of the audience, then turn it into a plan that ships and a budget that comes back as results. Strategy, web, design, video, media and social under one roof, so nothing is lost between the plan and the execution.',
    'about.mission.h': 'Mission',
    'about.mission': 'To be the partner a business trusts most while it grows: full-service, accountable for the execution, so the client can stay on their own business.',
    'about.vision.h': 'Vision',
    'about.vision': 'To draw the future together with our clients and build success that lasts, as the partner that helps a brand reach what it set out to be.',
    'meta.about.title': 'About — Sonla Marketing',
    'meta.about.description': 'Sonla is Taiwanese for “hell yeah”. A Vancouver marketing studio for brand strategy, web, design, video, media and social, and the founder behind it.',
    'nav.studio': 'Studio',
    'studio.eyebrow': 'Studio',
    'studio.h1': 'Film and photography, in-house.',
    'studio.lede': 'Production in-house, under the same strategy as the plan: brand stills and motion, event coverage, documentary and long-form film, and event production, end to end.',
    'studio.what': 'What we shoot',
    'studio.flagship': 'Flagship',
    'studio.process': 'How a job runs',
    'studio.flag.title': 'Sin-Thuân · Carrying the Torch',
    'studio.flag.p': 'A documentary for the Greater Vancouver Taiwanese-Canadian Association: sixty years of a community, told by the people who were there. Produced by Sonla with Taiwan Frogcast. Audience Choice Award, VTFS Short Film Contest 2026.',
    'studio.flag.watch': 'Watch the film',
    'studio.flag.book': 'The companion yearbook, 92 pages',
    'studio.work': 'Studio work',
    'studio.cta.h': 'Book a shoot',
    'studio.cta.p': 'Date, location and purpose are enough to start. We return a production plan and a quotation.',
    'studio.cta.btn': 'Start a brief',
    'meta.studio.title': 'Studio — Film and photography by Sonla Marketing',
    'meta.studio.description': 'Sonla Studio in Vancouver: brand stills and motion, event photo and video, documentary and long-form film, and event production. Book a shoot.',
    'services.h1': 'Eight disciplines, one plan.',
    'services.lede': 'Strategy first; then whatever the plan requires: web, design, video, media, social, photography. One team, so the plan and its execution are never separated.',
    'meta.services.title': 'Services — Sonla Marketing',
    'meta.services.description': 'Brand strategy, integrated marketing, websites, video, design, social media, paid media and photography, from one Vancouver team.',
    'work.h1': 'Work that shipped.',
    'work.lede': 'Films, channels, sites, books and photographs. Every one of these is live, and every number is real.',
    'work.case': 'Case',
    'work.st.h': 'Sin-Thuân · Carrying the Torch',
    'work.st.p1': 'The Greater Vancouver Taiwanese-Canadian Association turned sixty. We produced two things to mark it: a documentary, and a 92-page yearbook. Same research, same people, two forms.',
    'work.st.film': 'The film',
    'work.st.film.p': 'Directed by Robert L, produced by Yen L, with Taiwan Frogcast. Audience Choice Award, VTFS Short Film Contest 2026.',
    'work.st.book': 'The yearbook',
    'work.st.book.p': 'Ninety-two pages, black and gold: presidents, decades, the movements the Association stood with. Designed and typeset in-house.',
    'work.st.watch': 'Watch the film',
    'meta.work.title': 'Work — Sonla Marketing',
    'meta.work.description': 'Selected work by Sonla Marketing: the Sin-Thuân documentary and yearbook, a YouTube channel taken to five million views, the Taiwan Frogcast site, and photography.',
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
    'nav.menu': '選單',
    'nav.close': '關閉',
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
    'sec.services.lede': '八個專業，同一套策略。點一行看範圍與交付項目。',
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
    'founder.certs': '專業認證',
    'founder.more': '完整介紹',
    'meta.founder.title': 'Yen Liao — Sonla Marketing 創辦人',
    'meta.founder.description':
      'Yen Liao 是溫哥華 Sonla Marketing 的創辦人與首席策略：品牌策略、影像創作，Mensa International 的 Communication Officer。',
    'contact.title': '開始合作',
    'contact.lede': '告訴我們你想做什麼。兩個工作天內你會收到真人的回覆，不是罐頭信。',
    'contact.next': '接下來會發生什麼',
    'contact.step1': '我們讀完，兩個工作天內回覆。',
    'contact.step2': '三十分鐘通話，把需求談清楚。',
    'contact.step3': '一份提案：範圍、時程，以及我們要對哪些數字負責。',
    'contact.direct': '想直接寫信？',
    'f.name': '你的名字',
    'f.company': '公司或專案',
    'f.email': 'Email',
    'f.needs': '需要什麼？',
    'f.needs.hint': '有幾個選幾個。',
    'f.budget': '預算',
    'f.budget.hint': '選填。它幫我們提出大小合適的方案。',
    'f.timeline': '時程',
    'f.message': '說說你的狀況',
    'f.message.hint': '現在在哪、想到哪、已經決定了什麼。',
    'f.submit': '送出',
    'f.sending': '送出中…',
    'f.success.h': '收到了。',
    'f.success.p': '我們會在兩個工作天內回覆。',
    'f.error': '沒有送出去。直接寫信給我們，我們會接手。',
    'f.required': '這欄要填。',
    'f.email.invalid': '這個 email 看起來不對。',
    'meta.contact.title': '開始合作 — Sonla Marketing',
    'meta.contact.description': '給 Sonla Marketing 一份簡短的需求：要做什麼、預算、時程。我們兩個工作天內回覆。',
    'about.eyebrow': '關於 Sonla',
    'about.h1': '一間行銷事務所，\n名字是台語，\n地址在溫哥華。',
    'about.p1':
      'Sonla Marketing Ltd. 是一間充滿熱情與創意的行銷事務所。名字來自台語的「爽啦」，是客戶看到成果時發出的那一聲。我們想成為的就是那樣的夥伴：陪著一個品牌，直到它在市場中脫穎而出。',
    'about.p2':
      '每一個品牌都有自己的特質與潛力。我們透過研究與精準的受眾分析找到它，再把它變成真的會交付的計畫，讓每一分預算都轉化為成果。策略、網站、設計、影像、廣告與社群一站到底，計畫與執行之間不會有東西掉在地上。',
    'about.mission.h': '使命',
    'about.mission': '成為企業成長過程中最值得信賴的夥伴：全方位、對執行負責，讓客戶可以專注在自己的本業。',
    'about.vision.h': '願景',
    'about.vision': '與客戶共同描繪未來的藍圖，創造長期的成功與價值，成為幫助品牌實現願景的最佳夥伴。',
    'meta.about.title': '關於 — Sonla Marketing',
    'meta.about.description': 'Sonla 來自台語的「爽啦」。溫哥華的行銷事務所：品牌策略、網站、設計、影像、廣告與社群，以及背後的創辦人。',
    'nav.studio': 'Studio',
    'studio.eyebrow': 'Studio',
    'studio.h1': '影像製作，\n自己來。',
    'studio.lede': '製作在自家，策略同一套：品牌動靜態影像、活動紀錄、紀錄片與長片、活動製作，一站到底。',
    'studio.what': '我們拍什麼',
    'studio.flagship': '代表作',
    'studio.process': '一件案子怎麼進行',
    'studio.flag.title': '薪傳 Sin-Thuân',
    'studio.flag.p': '為大溫哥華台灣同鄉會製作的紀錄片：一個社群的六十年，由親歷的人來說。Sonla 製片，與 Taiwan Frogcast 共同出品。VTFS 短片競賽 2026 觀眾票選獎。',
    'studio.flag.watch': '看影片',
    'studio.flag.book': '同系列紀念年刊，92 頁',
    'studio.work': '影像作品',
    'studio.cta.h': '預約拍攝',
    'studio.cta.p': '日期、地點、用途，三件事就能開始。我們回覆一份製作計畫與報價。',
    'studio.cta.btn': '填需求',
    'meta.studio.title': 'Studio — Sonla Marketing 影像製作',
    'meta.studio.description': '溫哥華 Sonla Studio：品牌動靜態影像、活動攝影與錄影、紀錄片與長片、活動製作。預約拍攝。',
    'services.h1': '八個專業，\n一份計畫。',
    'services.lede': '策略先行，其後依計畫所需：網站、設計、影像、廣告、社群、攝影。同一個團隊，計畫與執行不分離。',
    'meta.services.title': '服務 — Sonla Marketing',
    'meta.services.description': '品牌策略、整合行銷、網站、影像、設計、社群、廣告投放與攝影，溫哥華的同一個團隊。',
    'work.h1': '交付過的作品。',
    'work.lede': '影片、頻道、網站、刊物、照片。每一件都在線上，每一個數字都是真的。',
    'work.case': '案例',
    'work.st.h': '薪傳 Sin-Thuân',
    'work.st.p1': '大溫哥華台灣同鄉會六十週年。我們做了兩件東西來記住它：一部紀錄片，一本 92 頁的紀念年刊。同一批研究、同一群人、兩種形式。',
    'work.st.film': '紀錄片',
    'work.st.film.p': 'Robert L 導演，Yen L 製片，與 Taiwan Frogcast 共同出品。VTFS 短片競賽 2026 觀眾票選獎。',
    'work.st.book': '紀念年刊',
    'work.st.book.p': '92 頁，黑金配色：歷任會長、每一個十年、同鄉會站過的每一場運動。設計與排版自己來。',
    'work.st.watch': '看影片',
    'meta.work.title': '作品 — Sonla Marketing',
    'meta.work.description': 'Sonla Marketing 精選作品：《薪傳》紀錄片與年刊、半年五百萬觀看的 YouTube 頻道、Taiwan Frogcast 網站、攝影。',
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
    { name: 'Brand Strategy', blurb: 'Positioning, audience segmentation and message architecture, established before any creative is made.',
      items: ['Market and audience research', 'Positioning and messaging framework', 'Brand identity guidelines'] },
    { name: 'Integrated Marketing', blurb: 'One plan across paid, owned and earned channels, with objectives, media mix and measurement agreed at the outset.',
      items: ['Campaign planning and media mix', 'Paid, owned and earned execution', 'Reporting against agreed KPIs'] },
    { name: 'Website Development', blurb: 'Bilingual, fast and search-ready sites, built to be maintained by your own team.',
      items: ['Information architecture and design', 'Build in English and Traditional Chinese', 'SEO, analytics and tag management'] },
    { name: 'Video Production', blurb: 'Concept to final cut for advertising, social and long-form, delivered in every platform format.',
      items: ['Concept, script and storyboard', 'Production and post-production', 'Platform-specific deliverables'] },
    { name: 'Graphic Design', blurb: 'Identity, print and digital collateral held to a single design system.',
      items: ['Identity and brand guidelines', 'Print and packaging', 'Social and advertising creative'] },
    { name: 'Social Media', blurb: 'Editorial calendar, content production and community management, reported monthly.',
      items: ['Content strategy and calendar', 'Copy, design and short-form video', 'Community management and reporting'] },
    { name: 'Paid Media', blurb: 'Media buying across Google, Meta and YouTube, optimised to the conversion that matters.',
      items: ['Search, display and video campaigns', 'Audience and creative testing', 'Attribution and weekly reporting'] },
    { name: 'Photography', blurb: 'Stills and motion produced as reusable brand assets, not one-off images.',
      items: ['Brand and product', 'Event coverage', 'Studio and portrait'] },
  ],
  zh: [
    { name: '品牌策略', blurb: '在任何創意產出之前，先確立定位、受眾分群與訊息架構。',
      items: ['市場與受眾研究', '定位與訊息框架', '品牌識別規範'] },
    { name: '整合行銷', blurb: '付費、自有與口碑媒體一份計畫，目標、媒體組合與衡量方式在開始前就談定。',
      items: ['活動企劃與媒體組合', '付費、自有、口碑三線執行', '對照約定 KPI 的成效報告'] },
    { name: '網站開發', blurb: '雙語、快速、對搜尋友善的網站，設計成你的團隊自己就能維護。',
      items: ['資訊架構與設計', '中英雙語建置', 'SEO、分析與代碼管理'] },
    { name: '影像製作', blurb: '從概念到定剪，涵蓋廣告、社群與長片，交付各平台規格版本。',
      items: ['概念、腳本與分鏡', '製作與後製', '各平台交付規格'] },
    { name: '平面設計', blurb: '識別、印刷與數位物料，統一在同一套設計系統之下。',
      items: ['識別系統與品牌規範', '印刷與包裝', '社群與廣告素材'] },
    { name: '社群經營', blurb: '編輯行事曆、內容製作與社群管理，按月提交成效報告。',
      items: ['內容策略與排程', '文案、設計與短影音', '社群管理與報告'] },
    { name: '廣告投放', blurb: 'Google、Meta 與 YouTube 的媒體採買，以關鍵轉換為優化目標。',
      items: ['搜尋、多媒體與影音廣告', '受眾與素材測試', '歸因分析與每週報告'] },
    { name: '攝影', blurb: '以可重複使用的品牌資產為目標製作動靜態影像，而非一次性的圖片。',
      items: ['品牌與產品', '活動紀錄', '棚拍與人像'] },
  ],
};
export const services: Record<Locale, string[]> = {
  en: serviceDetails.en.map((s) => s.name),
  zh: serviceDetails.zh.map((s) => s.name),
};

// Selected work. Empty until Yen supplies case studies; the cards below are
// honest placeholders that say so on the page.
// stat: the one line of result that earns the card. No stat = still in preparation.
export type Work = {
  title: string; tag: string; stat?: string; image?: string; alt?: string; href?: string;
  figures?: { n: string; l: string }[]; // a typographic data card instead of an image
  marks?: string[];                      // small logos shown on a figures card
  bg?: string;                           // a large, faded mark behind a figures card
  wide?: boolean;                        // first row: two wide cards, then three
};
export const work: Record<Locale, Work[]> = {
  en: [
    { title: 'Sin-Thuân · Carrying the Torch', tag: 'Documentary · produced by Sonla', wide: true, href: 'https://youtu.be/3V-EpRgRrXU',
      stat: 'Audience Choice Award, VTFS Short Film Contest 2026. For the Greater Vancouver Taiwanese-Canadian Association.',
      image: '/work/sin-thuan/poster-900.jpg', alt: 'Sin-Thuân film poster: portraits of Taiwanese-Canadian elders above the title in gold calligraphy' },
    { title: 'Taiwan Frogcast', tag: 'Website · bilingual · nonprofit media', wide: true, href: 'https://www.twfrogcast.org/',
      stat: 'Designed and built: hand-drawn explainers, sourced articles, English and Chinese.',
      image: '/work/twfrogcast/home-1800.jpg', alt: 'The Taiwan Frogcast homepage: a row of hand-drawn frog characters under the headline Taiwan, in our own words' },
    { title: 'Ontario Counterattack', tag: 'YouTube · end-to-end production',
      stat: 'Monetized in two weeks. Five million views in six months.',
      figures: [{ n: '5M', l: 'views · six months' }, { n: '36K', l: 'subscribers' }, { n: '400K', l: 'watch hours' }],
      marks: ['/brand/youtube.svg'], bg: '/brand/oca-mark.png', href: 'https://www.youtube.com/@ontario.counterattack' },
    { title: 'Photography', tag: 'Stills & motion · event coverage · studio',
      stat: 'Stills and motion for brands, events and the studio. One eye, whatever the subject.',
      image: '/work/photography/grid-1800.jpg', alt: 'Four photographs in a grid: a white Mercedes G-Class, a studio set with softboxes, a training drill, a basketball tip-off' },
    { title: 'Sin-Thuân · the yearbook', tag: 'Editorial design · 92 pages',
      stat: 'Sixty years of the Association, told by the people who were there.',
      image: '/work/sin-thuan/page-23-shot.jpg', alt: 'A page of the Sin-Thuân yearbook: a portrait beside a large gold numeral on black' },
  ],
  zh: [
    { title: '薪傳 Sin-Thuân', tag: '紀錄片・Sonla 製片', wide: true, href: 'https://youtu.be/3V-EpRgRrXU',
      stat: 'VTFS 短片競賽 2026 觀眾票選獎。為大溫哥華台灣同鄉會製作。',
      image: '/work/sin-thuan/poster-900.jpg', alt: '《薪傳》海報：台裔加拿大長輩群像，金色書法標題' },
    { title: 'Taiwan Frogcast', tag: '網站・雙語・非營利媒體', wide: true, href: 'https://www.twfrogcast.org/',
      stat: '設計與建置：手繪解說影片、有出處的文章，中英雙語。',
      image: '/work/twfrogcast/home-1800.jpg', alt: 'Taiwan Frogcast 首頁：一排手繪青蛙角色，標題 Taiwan, in our own words' },
    { title: '翁達瑞的逆襲', tag: 'YouTube・全權製作',
      stat: '兩週達成 YPP 營利資格，半年累積五百萬觀看。',
      figures: [{ n: '5M', l: '六個月觀看' }, { n: '36K', l: '訂閱' }, { n: '400K', l: '觀看小時' }],
      marks: ['/brand/youtube.svg'], bg: '/brand/oca-mark.png', href: 'https://www.youtube.com/@ontario.counterattack' },
    { title: '攝影', tag: '動靜態攝影・活動紀錄・專業棚拍',
      stat: '動態與靜態都拍，品牌、活動、棚拍都接。題材會變，眼睛不變。',
      image: '/work/photography/grid-1800.jpg', alt: '四格照片：白色賓士 G-Class、棚拍現場、訓練排練、籃球跳球' },
    { title: '薪傳・紀念年刊', tag: '刊物排版・92 頁',
      stat: '同鄉會六十年，由親歷的人來說。',
      image: '/work/sin-thuan/page-23-shot.jpg', alt: '《薪傳》年刊內頁，黑金配色，人物肖像與大數字' },
  ],
};

// Client logos live in src/data/clients.json, written by the logo-normalising
// script; the Clients section renders only when that list has entries.

// Founder credentials, newest first. `when` is shown as written; an en dash
// after a year means ongoing. Facts confirmed by Yen 2026-09-09:
// film award 2026 · Mensa since 2024 (still) · EGB 2024 (ended) · AMA 2023, North America.
export type Credential = { when: string; what: string; detail: string };
export const credentials: Record<Locale, Credential[]> = {
  en: [
    { when: '2026', what: 'VTFS Short Film Contest',
      detail: 'Audience Choice Award, Vancouver Taiwanese Film Society, for Sin-Thuân (薪傳), the documentary Yen produced.' },
    { when: '2025', what: 'Cross-country petition drive',
      detail: 'Organized and led a volunteer petition campaign from Vancouver to Quebec that gathered 2,500 signatures.' },
    { when: '2024–', what: 'Mensa International · Mensa Vancouver',
      detail: 'Communication Officer of Mensa International, leading communications across national groups in more than 90 countries. Vice President of Mensa Vancouver.' },
    { when: '2024', what: 'EntrepreneurGiveBack Movement',
      detail: 'Led a team of ten for the Vision2Reality Foundation, bringing in more than a hundred new supporters.' },
    { when: '2023', what: 'American Marketing Association collegiate case competition',
      detail: 'Second place among more than 200 institutions across North America, for an integrated marketing plan for The Wall Street Journal.' },
  ],
  zh: [
    { when: '2026', what: 'VTFS 短片競賽',
      detail: '溫哥華台灣電影協會短片競賽觀眾票選獎（Audience Choice Award），作品《薪傳》，Yen 擔任製片。' },
    { when: '2025', what: '跨城市連署行動',
      detail: '發起並帶領志工連署，從溫哥華到魁北克，蒐集兩千五百份連署。' },
    { when: '2024–', what: 'Mensa International・Mensa Vancouver',
      detail: 'Mensa International 的 Communication Officer，領導超過 90 個國家在地組織的國際溝通；同時擔任 Mensa Vancouver 副會長。' },
    { when: '2024', what: 'EntrepreneurGiveBack Movement',
      detail: '為 Vision2Reality Foundation 帶領十人團隊主導這項運動，募得一百多位新支持者。' },
    { when: '2023', what: '全美行銷協會（AMA）大學行銷企劃競賽',
      detail: '為《華爾街日報》規劃整合行銷計畫，在北美 200 多所學校中獲得第二名。' },
  ],
};

// Professional certifications, newest first. Names stay in English on both
// locales (proper nouns). `year` is the year issued; GTM shows its expiry
// because that is the only date on the certificate. `href` only where the
// issuer has a public verification page (read from the PDFs 2026-09-10).
export type Certification = { name: string; year: string; href?: string };
export const certifications: Certification[] = [
  { name: 'AWS Certified AI Business Strategist', year: '2026', href: 'https://www.credly.com/badges/0b1606a2-a5aa-4310-929e-4d716f7f0392' },
  { name: 'Marketing with Canva', year: '2025' },
  { name: 'Google Tag Manager Fundamentals', year: 'to 2027' },
  { name: 'Google Analytics Certification', year: '2024' },
  { name: 'Semrush Advanced Content Marketing', year: '2023' },
  { name: 'Yoast SEO for Beginners', year: '2023' },
  { name: 'Google Ads Search', year: '2021' },
  { name: 'Google Ads Display', year: '2021' },
  { name: 'Google Ads Video', year: '2021' },
  { name: 'Google Analytics IQ', year: '2021' },
  { name: 'Google Fundamentals of Digital Marketing', year: '2021', href: 'https://learndigital.withgoogle.com/link/1nj0h1pg9a8' },
];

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

// The brief form's options. `value` is what the email and Notion row carry,
// in English, so Yen reads one vocabulary whichever language the client wrote in.
export type Option = { value: string; label: string };
export const needs: Record<Locale, Option[]> = {
  en: [
    { value: 'Brand strategy', label: 'Brand strategy' },
    { value: 'Integrated marketing', label: 'Integrated marketing' },
    { value: 'Website', label: 'Website' },
    { value: 'Video production', label: 'Video production' },
    { value: 'Graphic design', label: 'Graphic design' },
    { value: 'Social media', label: 'Social media' },
    { value: 'Photography', label: 'Photography' },
    { value: 'Event coverage', label: 'Event photo & video' },
    { value: 'Film / long-form', label: 'Film & long-form production' },
    { value: 'Event management', label: 'Event management' },
    { value: 'Other', label: 'Something else' },
  ],
  zh: [
    { value: 'Brand strategy', label: '品牌策略' },
    { value: 'Integrated marketing', label: '整合行銷' },
    { value: 'Website', label: '網站' },
    { value: 'Video production', label: '影像製作' },
    { value: 'Graphic design', label: '平面設計' },
    { value: 'Social media', label: '社群經營' },
    { value: 'Photography', label: '攝影' },
    { value: 'Event coverage', label: '活動攝影與錄影' },
    { value: 'Film / long-form', label: 'Film 與長片製作' },
    { value: 'Event management', label: '活動企劃與執行' },
    { value: 'Other', label: '其他' },
  ],
};
export const budgets: Record<Locale, Option[]> = {
  en: [
    { value: 'Under CA$5k', label: 'Under CA$5k' },
    { value: 'CA$5k–15k', label: 'CA$5k–15k' },
    { value: 'CA$15k–50k', label: 'CA$15k–50k' },
    { value: 'CA$50k+', label: 'CA$50k+' },
    { value: 'Not sure yet', label: 'Not sure yet' },
  ],
  zh: [
    { value: 'Under CA$5k', label: '加幣 5 千以下' },
    { value: 'CA$5k–15k', label: '加幣 5 千到 1 萬 5' },
    { value: 'CA$15k–50k', label: '加幣 1 萬 5 到 5 萬' },
    { value: 'CA$50k+', label: '加幣 5 萬以上' },
    { value: 'Not sure yet', label: '還不確定' },
  ],
};
export const timelines: Record<Locale, Option[]> = {
  en: [
    { value: 'As soon as possible', label: 'As soon as possible' },
    { value: 'This quarter', label: 'This quarter' },
    { value: 'This year', label: 'This year' },
    { value: 'Just exploring', label: 'Just exploring' },
  ],
  zh: [
    { value: 'As soon as possible', label: '越快越好' },
    { value: 'This quarter', label: '這一季' },
    { value: 'This year', label: '今年內' },
    { value: 'Just exploring', label: '先了解看看' },
  ],
};

// What the studio shoots. `pre` is what the brief form preselects from the CTA.
export type Discipline = { name: string; blurb: string; items: string[]; pre: string };
export const disciplines: Record<Locale, Discipline[]> = {
  en: [
    { name: 'Brand stills and motion', pre: 'Photography,Video production',
      blurb: 'A library of stills and motion built to one visual system, so a single production serves web, social, advertising and print for seasons rather than weeks.',
      items: ['Art direction to the brand guidelines', 'Product, environment and portrait sets', 'Master files and platform cut-downs'] },
    { name: 'Event coverage', pre: 'Event coverage',
      blurb: 'Photo and video documentation of conferences, launches, competitions and community programmes, delivered to an agreed schedule with highlights first.',
      items: ['Pre-production and shot list', 'Multi-camera coverage', 'Highlights first, full archive after'] },
    { name: 'Documentary and film', pre: 'Film / long-form',
      blurb: 'Long-form work with a thesis: archival research, interviews and a festival-grade finish.',
      items: ['Research, treatment and interviews', 'Direction and cinematography', 'Edit, colour grade and sound mix'] },
    { name: 'Series and channels', pre: 'Video production',
      blurb: 'Programme formats, production calendars and channel operations for series that publish on a cadence and compound an audience.',
      items: ['Format design and scripting', 'Studio and location production', 'Publishing, analytics and growth'] },
    { name: 'Events, produced', pre: 'Event management',
      blurb: 'When the deliverable is the event itself: concept, run of show, vendor and volunteer coordination, and the coverage that extends its reach afterwards.',
      items: ['Concept and run of show', 'Venue, vendor and volunteer coordination', 'Coverage and post-event content'] },
  ],
  zh: [
    { name: '品牌動靜態影像', pre: 'Photography,Video production',
      blurb: '依同一套視覺系統建立影像資產庫。一次製作，網站、社群、廣告與印刷長期共用，以季計而非以週計。',
      items: ['依品牌規範進行美術指導', '產品、場域與人像組合', '母檔與各平台版本'] },
    { name: '活動攝影與錄影', pre: 'Event coverage',
      blurb: '論壇、發表會、賽事與社群活動的影像紀錄，依約定時程交付，精華先行、完整檔案隨後。',
      items: ['前製與拍攝清單', '多機位拍攝', '精華版先交，完整檔案隨後'] },
    { name: '紀錄片與 film', pre: 'Film / long-form',
      blurb: '有論點的長篇作品：檔案研究、深度訪談，以影展規格完成。',
      items: ['研究、企劃書與訪談', '導演與攝影', '剪輯、調色與混音'] },
    { name: '節目與頻道製作', pre: 'Video production',
      blurb: '節目形式、製作排程與頻道營運，讓系列作品按節奏上架、持續累積受眾。',
      items: ['形式設計與腳本', '棚拍與外景製作', '上架、數據與成長'] },
    { name: '接辦活動', pre: 'Event management',
      blurb: '當交付物就是活動本身：概念、流程、場地廠商與志工協調，以及延續活動效益的影像內容。',
      items: ['概念與流程設計', '場地、廠商與志工協調', '紀錄與活動後內容'] },
  ],
};

// How the studio runs a job, in order. A real sequence, so the steps are numbered.
export const process: Record<Locale, { h: string; p: string }[]> = {
  en: [
    { h: 'Brief and objectives', p: 'What the work is for, who it is for, and how its success will be judged. Written down and agreed.' },
    { h: 'Pre-production', p: 'Recce, shot list, schedule, crew and permissions. The day is planned before anyone picks up a camera.' },
    { h: 'Production', p: 'Direction on set, to the plan and to the brand guidelines, with room for the moment that was not scripted.' },
    { h: 'Post and delivery', p: 'Edit, grade and sound, then master files, platform cut-downs and an organised archive you own.' },
  ],
  zh: [
    { h: '需求與目標', p: '這件作品為了什麼、給誰看、怎麼判定成功。白紙黑字，雙方確認。' },
    { h: '前製', p: '勘景、拍攝清單、排程、人員與許可。開機之前，那一天已經規劃完畢。' },
    { h: '製作', p: '現場依計畫與品牌規範執導，同時保留給沒有寫在腳本裡的那個瞬間。' },
    { h: '後製與交付', p: '剪輯、調色、聲音，然後是母檔、各平台版本，以及一份屬於你的、整理過的檔案庫。' },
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
