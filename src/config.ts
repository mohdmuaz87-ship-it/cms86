export const site = {
  name: 'CMS86',
  tagline: 'Leads from content.',
  positioning: 'I develop leaders and ambassadors with MLM and network marketing',
  heroLead:
    'Who build their own businesses — and help full-time employees create side income that can support their parents and families — using proven digital-first marketing strategies, within three years.',
  author: 'CM',
  url: 'https://autumnal-teal-wildcat-94.hostingersite.com',
  /** Digits only, country code included. Replace before go-live. */
  whatsappNumber: '60123759498',
  webinarCta: 'Message me about the journey',
  disclosureLine:
    'I am an independent distributor for a direct-selling company and can earn from sales.',
} as const;

export const categories = [
  {
    slug: 'journey',
    label: 'Journey',
    short: 'Journey',
    href: '/journey/',
    description: 'How I started in July 2023, including the quiet months and what kept me going.',
  },
  {
    slug: 'achievement',
    label: 'Achievement',
    short: 'Achievement',
    href: '/achievement/',
    description: 'Results from the team, with the ups and downs that sit behind the numbers.',
  },
  {
    slug: 'marketing-strategy',
    label: 'Marketing strategy',
    short: 'Marketing strategy',
    href: '/marketing-strategy/',
    description: 'How I talk to customers and partners, and what I learned about reaching people.',
  },
  {
    slug: 'team-building',
    label: 'Team building',
    short: 'Team building',
    href: '/team-building/',
    description: 'How partners joined, how leaders grew, and what helps a team stay.',
  },
] as const;

export type CategorySlug = (typeof categories)[number]['slug'];

export function categoryLabel(slug: string) {
  return categories.find((c) => c.slug === slug)?.short ?? slug;
}

export function postPath(
  post: { id: string; data: { category: string } },
  lang: 'en' | 'ms' = 'en',
) {
  const prefix = lang === 'ms' ? '/bm' : '';
  return `${prefix}/${post.data.category}/${post.id}/`;
}

export function whatsappHref(message: string) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}

export function postWhatsappMessage(title: string) {
  return `Hi CM, I read “${title}” on CMS86 and want to know more about your journey.`;
}
