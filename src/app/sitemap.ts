import type { MetadataRoute } from 'next';
import { articles } from '@/lib/content';

export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    'about/',
    'services/',
    'products/',
    'blog/',
    'faq/',
    'contact/',
    ...articles.map((article) => `blog/${article.slug}/`),
  ];
  return paths.map((path) => ({ url: `https://www.leeqtech.org/${path}` }));
}
