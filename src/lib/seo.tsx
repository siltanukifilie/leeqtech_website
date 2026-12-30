import type { Metadata } from 'next';
import { absolute, company } from '@/config/company';
export function pageMeta(
  path: string,
  title: string,
  description: string,
  image = '/assets/photos/rwandan-technology-team.png',
  alt = 'People collaborating on technology',
): Metadata {
  const url = absolute(path);
  const images = [{ url: absolute(image), alt }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { siteName: company.brand, title, description, url, type: 'website', images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
export function Schema({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(
          /</g,
          '\\u003c',
        ),
      }}
    />
  );
}
export const publisher = { '@id': absolute('/#company') };
export function CompanySchema() {
  return (
    <Schema
      data={{
        '@graph': [
          {
            '@type': 'Organization',
            ...publisher,
            name: company.brand,
            legalName: company.legalName,
            email: company.email,
            url: company.origin,
            logo: absolute('/assets/leeq-symbol.png'),
            address: { '@type': 'PostalAddress', addressLocality: 'Kigali', addressCountry: 'RW' },
          },
          { '@type': 'WebSite', name: company.brand, url: company.origin, publisher },
        ],
      }}
    />
  );
}
export function Breadcrumbs({ items }: { items: [string, string][] }) {
  return (
    <Schema
      data={{
        '@type': 'BreadcrumbList',
        itemListElement: [['Home', '/'], ...items].map(([name, path], i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name,
          item: absolute(path),
        })),
      }}
    />
  );
}
