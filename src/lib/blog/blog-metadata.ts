/**
 * Adaptador del blog (2026-12-13): los artículos viven en `src/content/blog`. Este
 * módulo conserva la interfaz que usan el listado, los relacionados y la página del
 * artículo.
 */
import { POSTS, getPost, authorOf } from '@/content/blog';

export interface PostMeta {
  title: string;
  description: string;
  date: string;
  updated: string;
  slug: string;
  author: string;
  coverImage: string;
  readingTime: string;
  language: string;
  category: string;
  tags: string[];
}

const toMeta = (p: (typeof POSTS)[number]): PostMeta => ({
  title: p.title,
  description: p.description,
  date: p.date,
  updated: p.updated,
  slug: p.slug,
  author: authorOf(p).name,
  coverImage: p.coverImage,
  readingTime: p.readingTime,
  language: 'es',
  category: p.category,
  tags: p.tags,
});

export const blogPostsMetadata: PostMeta[] = POSTS.map(toMeta);

export function getAllPostsMetadata(locale: string = 'es'): PostMeta[] {
  return blogPostsMetadata.filter((post) => post.language === locale);
}

export function getPostMetadataBySlug(slug: string, locale: string = 'es'): PostMeta | undefined {
  const p = getPost(slug);
  return p && locale === 'es' ? toMeta(p) : undefined;
}
