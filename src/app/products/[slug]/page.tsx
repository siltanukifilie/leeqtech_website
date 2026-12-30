import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products, flagship, productPath, enquiryPath } from '@/lib/products';
import { absolute, company } from '@/config/company';
import { Breadcrumbs, Schema, pageMeta, publisher } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.id }));
}
async function lookup({ params }: Props) {
  const { slug } = await params;
  return products.find((p) => p.id === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await lookup(props);
  return pageMeta(
    productPath(p),
    p === flagship
      ? 'Guad Books | AI accounting and tax software for Rwanda'
      : p.name + ' | ' + p.category,
    p.description,
    p.image,
    p.imageAlt,
  );
}
export default async function ProductPage(props: Props) {
  const p = await lookup(props);
  const main = p === flagship;
  return (
    <>
      <Schema
        data={{
          '@type': 'SoftwareApplication',
          name: p.name,
          description: p.description,
          applicationCategory: main
            ? 'BusinessApplication'
            : p.id === 'organizeme'
              ? 'Productivity'
              : 'SocialNetworkingApplication',
          url: absolute(productPath(p)),
          image: absolute(p.image),
          publisher,
          creativeWorkStatus: p.stage,
        }}
      />
      <Breadcrumbs
        items={[
          ['Products', '/products/'],
          [p.name, productPath(p)],
        ]}
      />
      <div className="container">
        <nav className="product-trail" aria-label="Breadcrumb">
          <Link href="/products/">Products</Link> / {p.name}
        </nav>
        <section className="product-lead">
          <div>
            <p className="eyebrow">
              {main ? 'Flagship product' : p.category} · {p.stage}
            </p>
            <h1>{p.name}</h1>
            <h2>{p.headline}</h2>
            <p>{p.description}</p>
            <div className="hero-actions">
              <Link className="button button-primary" href={enquiryPath(p)}>
                {p.action}
              </Link>
              <a className="text-link" href="#features">
                Explore features
              </a>
            </div>
          </div>
          <img
            className="preview"
            fetchPriority="high"
            width={main ? 1672 : 1536}
            height={main ? 941 : 1024}
            src={p.image}
            alt={p.imageAlt}
          />
        </section>
        <section className="product-story">
          <div>
            <p className="eyebrow">Who we’re building for</p>
            <h2>{p.audience}</h2>
          </div>
          <p>{p.problem}</p>
        </section>
      </div>
      <section className="section feature-band" id="features">
        <div className="container">
          <p className="eyebrow">Product roadmap</p>
          <h2>Planned features</h2>
          <div className="feature-list">
            {p.features.map(([name, detail], i) => (
              <article key={name}>
                <span className="eyebrow">0{i + 1}</span>
                <h3>{name}</h3>
                <p>{detail}</p>
              </article>
            ))}
          </div>
          {main && (
            <p className="guidance">
              Businesses and their advisers remain responsible for reviewing figures and filing
              returns.
            </p>
          )}
        </div>
      </section>
      <section className="container product-story">
        <div>
          <p className="eyebrow">How it works</p>
          <h2>{main ? 'From receipt to report' : 'A typical day with ' + p.name}</h2>
          {main && (
            <p>
              Our plan is a cloud subscription for businesses and accounting teams. We’re exploring
              document extraction and AI-assisted review, with controlled access to each business’s
              records. Contact us about availability and pricing.
            </p>
          )}
        </div>
        <ol>
          {p.workflow.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>
      <section className="contact-cta">
        <div className="container">
          <div>
            <p className="eyebrow">A product of {company.legalName}</p>
            <h2>
              {main ? 'Take control of your business finances.' : 'Interested in ' + p.name + '?'}
            </h2>
          </div>
          <div>
            <p>Tell us what you need and we’ll explain what you can try today.</p>
            <Link href={enquiryPath(p)} className="button button-light">
              {p.action}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
