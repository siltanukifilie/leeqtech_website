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
  const relatedArticles = articles.filter((item) => item.slug !== slug);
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
        <div className="article-reading container">
          <aside className="article-overview" aria-label="Article overview">
            <p className="eyebrow">In this guide</p>
            <p className="article-takeaway">{article.description}</p>
            <nav className="article-outline" aria-label="On this page">
              {article.sections.map((section, index) => (
                <a href={`#section-${index + 1}`} key={section.heading}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  {section.heading}
                </a>
              ))}
            </nav>
          </aside>
          <div className="article-body">
            <p className="article-lede">
              Good technology decisions start with a clear understanding of the work, the people
              involved and the result you want to improve.
            </p>
            {article.sections.map((section, index) => (
              <section id={`section-${index + 1}`} key={section.heading}>
                <p className="article-step">Step {String(index + 1).padStart(2, '0')}</p>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
            <div className="article-end">
              <p>Keep exploring</p>
              <h2>More practical guidance from LeeqTech.</h2>
              <div className="article-related">
                {relatedArticles.map((item) => (
                  <Link href={`/blog/${item.slug}/`} key={item.slug}>
                    <span>{item.category}</span>
                    <strong>{item.title}</strong>
                    <em>Read article</em>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>
      <ContactCTA />
    </>
  );
}
