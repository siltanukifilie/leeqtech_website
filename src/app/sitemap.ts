import { absolute } from '@/config/company';
import { products, productPath } from '@/lib/products';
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
    'privacy-policy/',
    'terms-of-use/',
    'cookie-policy/',
    ...products.map((p) => productPath(p).slice(1)),
    ...articles.map((article) => `blog/${article.slug}/`),
  ];
  return paths.map((path) => ({ url: absolute('/' + path) }));
}
