import type { Lang } from './lang';

export const siteCopy = {
  en: {
    tagline: 'Leads from content.',
    positioning: 'I develop leaders and ambassadors with MLM and network marketing',
    heroLead:
      'Who build their own businesses — and help full-time employees create side income that can support their parents and families — using proven digital-first marketing strategies, within three years.',
    webinarCta: 'Message me about the journey',
    disclosureLine:
      'I am an independent distributor for a direct-selling company and can earn from sales.',
    chatMessage: 'Hi CM, I found CMS86 and want to know more about your journey.',
  },
  ms: {
    tagline: 'Prospek daripada kandungan.',
    positioning: 'Saya membangunkan pemimpin dan duta melalui MLM dan pemasaran rangkaian',
    heroLead:
      'Yang membina perniagaan mereka sendiri — dan membantu pekerja sepenuh masa menjana pendapatan sampingan yang boleh menyara ibu bapa dan keluarga mereka — menggunakan strategi pemasaran digital yang terbukti, dalam tempoh tiga tahun.',
    webinarCta: 'Mesej saya tentang perjalanan ini',
    disclosureLine:
      'Saya ialah pengedar bebas bagi sebuah syarikat jualan langsung dan boleh memperoleh pendapatan daripada jualan.',
    chatMessage: 'Hai CM, saya menemui CMS86 dan ingin mengetahui lebih lanjut tentang perjalanan anda.',
  },
} as const;

export const categoriesCopy = {
  en: [
    {
      slug: 'journey',
      label: 'Journey',
      short: 'Journey',
      description: 'How I started in July 2023, including the quiet months and what kept me going.',
    },
    {
      slug: 'achievement',
      label: 'Achievement',
      short: 'Achievement',
      description: 'Results from the team, with the ups and downs that sit behind the numbers.',
    },
    {
      slug: 'marketing-strategy',
      label: 'Marketing strategy',
      short: 'Marketing strategy',
      description: 'How I talk to customers and partners, and what I learned about reaching people.',
    },
    {
      slug: 'team-building',
      label: 'Team building',
      short: 'Team building',
      description: 'How partners joined, how leaders grew, and what helps a team stay.',
    },
  ],
  ms: [
    {
      slug: 'journey',
      label: 'Perjalanan',
      short: 'Perjalanan',
      description:
        'Bagaimana saya bermula pada Julai 2023, termasuk bulan-bulan yang sunyi dan perkara yang membuatkan saya terus bertahan.',
    },
    {
      slug: 'achievement',
      label: 'Pencapaian',
      short: 'Pencapaian',
      description: 'Hasil daripada pasukan, berserta naik turun yang tersembunyi di sebalik angka-angka itu.',
    },
    {
      slug: 'marketing-strategy',
      label: 'Strategi pemasaran',
      short: 'Strategi pemasaran',
      description:
        'Cara saya berbual dengan pelanggan dan rakan niaga, serta apa yang saya pelajari tentang cara menjangkau orang.',
    },
    {
      slug: 'team-building',
      label: 'Pembinaan pasukan',
      short: 'Pembinaan pasukan',
      description: 'Bagaimana rakan niaga menyertai, bagaimana pemimpin berkembang, dan perkara yang membantu sesebuah pasukan kekal.',
    },
  ],
} as const;

export const ui = {
  en: {
    myJourney: 'My Journey',
    stats: 'Stats',
    game: 'Game',
    mlmCompany: 'MLM company',
    about: 'About',
    chat: 'Chat',
    menu: 'Menu',
    primaryNav: 'Primary',
    language: 'Language',
    english: 'English',
    malay: 'Bahasa Malaysia',
    home: 'Home',
    startHere: 'Start here',
    heroStart: 'Start here',
    webinar: 'Webinar',
    disclosure: 'Disclosure',
    privacy: 'Privacy',
    footerNav: 'Footer',
    introduction: 'Introduction',
    browse: 'Browse',
    blogCategories: 'Blog categories',
    categoriesIntro:
      'Journey, achievement, marketing strategy, and team building — the story of building a team since July 2023.',
    viewPosts: 'View posts',
    writing: 'Writing',
    latestPosts: 'Latest posts',
    latestIntro: 'Newest first. Each post ends with a clear next step.',
    readMore: 'Read more',
    category: 'Category',
    postsIn: (name: string) => `Posts in ${name}`,
    comingSoon: 'Posts for this category are coming soon.',
    by: 'By',
    updated: 'Updated',
    nextStep: 'Next step',
    postCtaHeading: 'Message me about the journey',
    postDisclosure: "I'm an independent distributor for a direct-selling company, and I can earn from sales.",
    postCtaBody:
      "Want to hear about this journey from me? Just message me on WhatsApp. No income promises, we can just chat.",
    messageWhatsapp: 'Message me on WhatsApp',
    scoreboard: 'Scoreboard',
    scoreboardHeading: 'Built for leaders and joiners',
    scoreboardUpdated: 'Updated',
    scoreboardPeriod: 'Scoreboard period',
    scoreboardFigures: 'Scoreboard figures',
    viewMore: 'View more',
    postWhatsapp: (title: string) =>
      `Hi CM, I read “${title}” on CMS86 and I'd like to hear more about your journey.`,
  },
  ms: {
    myJourney: 'Perjalanan Saya',
    stats: 'Statistik',
    game: 'Permainan',
    mlmCompany: 'Syarikat MLM',
    about: 'Tentang',
    chat: 'Hubungi',
    menu: 'Menu',
    primaryNav: 'Navigasi utama',
    language: 'Bahasa',
    english: 'English',
    malay: 'Bahasa Malaysia',
    home: 'Laman utama',
    startHere: 'Mula di sini',
    heroStart: 'Mula',
    webinar: 'Webinar',
    disclosure: 'Pendedahan',
    privacy: 'Privasi',
    footerNav: 'Pengaki',
    introduction: 'Pengenalan',
    browse: 'Teroka',
    blogCategories: 'Kategori blog',
    categoriesIntro:
      'Perjalanan, pencapaian, strategi pemasaran dan pembinaan pasukan — kisah membina pasukan sejak Julai 2023.',
    viewPosts: 'Lihat catatan',
    writing: 'Penulisan',
    latestPosts: 'Catatan terkini',
    latestIntro: 'Yang terbaharu dahulu. Setiap catatan diakhiri dengan langkah seterusnya yang jelas.',
    readMore: 'Baca lagi',
    category: 'Kategori',
    postsIn: (name: string) => `Catatan dalam ${name}`,
    comingSoon: 'Catatan untuk kategori ini akan menyusul tidak lama lagi.',
    by: 'Oleh',
    updated: 'Dikemas kini',
    nextStep: 'Langkah seterusnya',
    postCtaHeading: 'Mesej aku pasal perjalanan ni',
    postDisclosure: 'Aku pengedar bebas untuk satu syarikat jualan langsung, dan aku boleh dapat income dari jualan.',
    postCtaBody:
      'Nak dengar cerita perjalanan ni dari aku sendiri? Mesej je aku kat WhatsApp. Takde janji income, kita borak je.',
    messageWhatsapp: 'Mesej aku kat WhatsApp',
    scoreboard: 'Papan skor',
    scoreboardHeading: 'Angka pasukan untuk pemimpin dan bakal ahli',
    scoreboardUpdated: 'Dikemas kini',
    scoreboardPeriod: 'Tempoh papan skor',
    scoreboardFigures: 'Angka papan skor',
    viewMore: 'Lihat lagi',
    postWhatsapp: (title: string) =>
      `Hai CM, aku baca “${title}” kat CMS86 dan nak tahu lagi pasal perjalanan awak.`,
  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}

export function getSiteCopy(lang: Lang) {
  return siteCopy[lang];
}

export function getCategories(lang: Lang) {
  return categoriesCopy[lang].map((category) => ({
    ...category,
    href: lang === 'ms' ? `/bm/${category.slug}/` : `/${category.slug}/`,
  }));
}

export function getCategoryLabel(slug: string, lang: Lang) {
  return categoriesCopy[lang].find((c) => c.slug === slug)?.short ?? slug;
}
