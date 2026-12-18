export const site = {
  name: 'Cyphreme',
  tagline: 'Leads from content. Agents from clarity.',
  positioning:
    'Three years of getting leads and agents — first with TikTok and Meta, now with SEO and AI search.',
  author: 'Muaz Poh',
  url: 'https://cyphreme.com',
  /** Digits only, country code included. Replace before go-live. */
  whatsappNumber: '60000000000',
  webinarCta: 'Message me about the journey',
  disclosureLine:
    'I am an independent distributor for a direct-selling company and can earn from sales.',
} as const;

export const categories = [
  {
    slug: 'journey',
    label: 'My journey',
    short: 'My journey',
    href: '/journey/',
    description: 'Three years of building leads and a team — what I tried, what failed, what stuck.',
  },
  {
    slug: 'tiktok',
    label: 'TikTok',
    short: 'TikTok',
    href: '/tiktok/',
    description: 'Short video for attention, trust, and conversations that turn into leads.',
  },
  {
    slug: 'meta',
    label: 'Meta',
    short: 'Meta',
    href: '/meta/',
    description: 'Facebook and Instagram — organic posts, groups, and ads that brought prospects.',
  },
  {
    slug: 'seo',
    label: 'SEO & AI search',
    short: 'SEO & AI',
    href: '/seo/',
    description: 'Search and AI answers as the next channel for leads and agents.',
  },
] as const;

export type CategorySlug = (typeof categories)[number]['slug'];

export function categoryLabel(slug: string) {
  return categories.find((c) => c.slug === slug)?.short ?? slug;
}

export function postPath(post: { id: string; data: { category: string } }) {
  return `/${post.data.category}/${post.id}/`;
}

export function whatsappHref(message: string) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${site.whatsappNumber}?text=${text}`;
}

export function postWhatsappMessage(title: string) {
  return `Hi Muaz, I read “${title}” on Cyphreme and want to know more about your journey.`;
}
