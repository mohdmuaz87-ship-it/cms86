import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const postSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  updated: z.coerce.date().optional(),
  category: z.enum(['journey', 'achievement', 'marketing-strategy', 'team-building']),
  featured: z.boolean().default(false),
  showDisclosure: z.boolean().default(true),
  image: z.string(),
  imageAlt: z.string(),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: postSchema,
});

const blogBm = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog-bm' }),
  schema: postSchema,
});

export const collections = { blog, blogBm };
