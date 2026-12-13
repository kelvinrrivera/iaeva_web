/** Adaptador del blog: el HTML de cada artículo vive en `src/content/blog/posts`. */
import { getPost } from '@/content/blog';

export function getArticleContent(slug: string, _locale: string = 'es'): string {
  return getPost(slug)?.html ?? '';
}
