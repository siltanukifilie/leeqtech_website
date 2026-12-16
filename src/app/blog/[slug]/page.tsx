import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { articles } from '@/lib/content';
import { ContactCTA } from '@/components/Sections';

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  return {
    title: article.title,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: 'article',
      siteName: 'LeeqTech',
      url: `/blog/${article.slug}/`,
      images: [{ url: article.image, width: 1536, height: 1024, alt: article.imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
  };
}
export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  return (
    <>
      <article className="article-page">
        <header className="article-header container">
          <Link className="text-link" href="/blog/">
            All insights
          </Link>
          <div className="article-meta">
            <span>{article.category}</span>
            <span>{article.readTime}</span>
          </div>
          <h1>{article.title}</h1>
          <p>{article.description}</p>
        </header>
        <div className="article-hero container">
          <img
            src={article.image}
            srcSet={article.imageSrcSet}
            sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 1100px) calc(100vw - 64px), (max-width: 1336px) calc(100vw - 96px), 1240px"
            alt={article.imageAlt}
            width="1536"
            height="1024"
            decoding="async"
          />
        </div>
        <div className="article-body">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}
          <div className="article-end">
            <p>More from LeeqTech</p>
            {articles
              .filter((item) => item.slug !== slug)
              .map((item) => (
                <Link href={`/blog/${item.slug}/`} key={item.slug}>
                  {item.title}
                </Link>
              ))}
          </div>
        </div>
      </article>
      <ContactCTA />
    </>
  );
}
