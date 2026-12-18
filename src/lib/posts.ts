import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

export async function getPosts() {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getPostsByCategory(category: BlogPost['data']['category']) {
  return (await getPosts()).filter((post) => post.data.category === category);
}

export async function getPostPaths(category: BlogPost['data']['category']) {
  const posts = await getPostsByCategory(category);
  return posts.map((post) => ({
    params: { slug: post.id },
    props: { post },
  }));
}
