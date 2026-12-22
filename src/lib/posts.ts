import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/lang';

export type BlogPost = CollectionEntry<'blog'> | CollectionEntry<'blogBm'>;

export async function getPosts(lang: Lang = 'en') {
  const posts = lang === 'ms' ? await getCollection('blogBm') : await getCollection('blog');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getPostsByCategory(category: BlogPost['data']['category'], lang: Lang = 'en') {
  return (await getPosts(lang)).filter((post) => post.data.category === category);
}

export async function getPostPaths(category: BlogPost['data']['category'], lang: Lang = 'en') {
  const posts = await getPostsByCategory(category, lang);
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}
