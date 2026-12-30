import Link from 'next/link';
import {
  Compass,
  MessageCircle,
  MessagesSquare,
  PanelsTopLeft,
  Handshake,
  CircleHelp,
  Lightbulb,
  Plus,
  Check,
} from 'lucide-react';
import { articles, faqs, mission, services, vision } from '@/lib/content';
import ServiceIcon from './ServiceIcon';
import ServiceFlipGrid from './ServiceFlipGrid';

import { Contacts } from './Company';
import { company } from '@/config/company';
import { products, flagship, productPath, enquiryPath } from '@/lib/products';

export function PageIntro({
  label,
  title,
  accent,
  description,
}: {
  label: string;
  title: string;
  accent?: string;
  description: string;
}) {
  return (
    <section className="page-intro container">
      <p className="eyebrow">
        <span className="label-dot" />
        {label}
      </p>
      <h1>
        {title}
        {accent && (
          <>
            <br />
            <span>{accent}</span>
          </>
        )}
      </h1>
      <p className="page-description">{description}</p>
    </section>
  );
}

export function ServicesSection({ detailed = false }: { detailed?: boolean }) {
  return (
    <section
      className={`section services-section ${detailed ? 'services-detailed' : ''}`}
      aria-labelledby="services-heading"
    >
      <div className="container">
        {!detailed && (
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / Technology services</p>
              <h2 id="services-heading">
                What we can build
                <br />
                <span className="muted-heading">with your team.</span>
              </h2>
            </div>
            <div>
              <p>
                Whether you need a customer portal, a reporting dashboard or an AI assistant, we can
                help you plan, build and launch it.
              </p>
              <Link href="/services/" className="text-link">
                Explore our services
              </Link>
            </div>
          </div>
        )}
        {detailed && (
          <h2 id="services-heading" className="sr-only">
            Our six services
          </h2>
        )}
        {!detailed ? (
          <ServiceFlipGrid services={services} />
        ) : (
          <div className="service-detail-list">
            {services.map((service, index) => (
              <article className="service-detail" key={service.id} id={`service-${service.id}`}>
                <div className="service-symbol">
                  <span className="icon-badge" aria-hidden="true">
                    <ServiceIcon id={service.id} size={25} />
                  </span>
                  <span className="service-number">0{index + 1}</span>
                </div>
                <div className="service-copy">
                  <h3>{service.headline}</h3>
                  <p className="service-label">{service.title}</p>
                  <p>{service.description}</p>
                  <ul className="inclusion-list">
                    {service.includes.map((item) => (
                      <li key={item}>
                        <Check size={17} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    className="text-link"
                    href={`/contact/?service=${encodeURIComponent(service.shortTitle === 'Development' ? 'Development' : service.title)}`}
                  >
                    Discuss your project
                  </Link>
                </div>
                <div className="service-image">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    style={{ objectPosition: service.imagePosition }}
                    width="1536"
                    height="1024"
                    loading="lazy"
                  />
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function AboutSection({ full = false }: { full?: boolean }) {
  return (
    <section
      className={`section about-section${full ? ' about-full' : ''}`}
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="about-grid">
          <div className="about-visual">
            <img
              src="/optimised/kigali-city.webp"
              srcSet="/optimised/kigali-city-640.webp 640w, /optimised/kigali-city.webp 1100w"
              sizes="(max-width: 600px) 90vw, (max-width:820px) 760px, 560px"
              alt="Kigali city and its green hills"
              width="1536"
              height="1024"
              loading="lazy"
            />
            <div className="photo-caption">
              <span>Rooted in Rwanda.</span>
              <span>Inspired by Africa.</span>
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">{full ? 'About us' : '03 / About LeeqTech'}</p>
            <h2 id="about-heading">
              Technology partners.
              <br />
              <span className="blue-text">Product builders.</span>
            </h2>
            <p className="large-copy">We build software in {company.location}.</p>
            <p>
              At {company.legalName}, we start by listening to the people who will use the software.
              Together we decide what to build, test a prototype and plan the launch.
            </p>
            {full && (
              <p>
                Alongside our work for clients, we develop{' '}
                <Link className="text-link" href="/products/">
                  our own products
                </Link>
                . We’re building Guad Books for bookkeeping, OrganizeMe for project planning and
                HabConnect for the Ethiopian diaspora.
              </p>
            )}
            {!full && (
              <Link href="/about/" className="text-link">
                Get to know LeeqTech
              </Link>
            )}
          </div>
        </div>
        {full && (
          <div className="purpose-grid">
            <article>
              <span className="purpose-icon icon-badge" aria-hidden="true">
                <Compass size={24} strokeWidth={1.75} />
              </span>
              <p className="eyebrow">Our mission</p>
              <h3>Make possibility practical.</h3>
              <p>{mission}</p>
            </article>
            <article className="vision-card">
              <div className="vision-content">
                <div className="vision-copy">
                  <span className="purpose-icon icon-badge" aria-hidden="true">
                    <Lightbulb size={24} strokeWidth={1.75} />
                  </span>
                  <p className="eyebrow">Our vision</p>
                  <h3>
                    A brighter Africa,
                    <br />
                    enabled by technology.
                  </h3>
                  <p>{vision}</p>
                </div>
                <img
                  className="vision-map"
                  src="/optimised/connected-africa-blue.webp"
                  alt=""
                  width="1297"
                  height="1212"
                  loading="lazy"
                />
              </div>
            </article>
          </div>
        )}
      </div>
    </section>
  );
}

export function ProductsSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      className={`section products-section${standalone ? ' standalone-section' : ''}`}
      aria-labelledby="products-heading"
    >
      <div className="container">
        {!standalone && (
          <div className="section-heading">
            <div>
              <p className="eyebrow">02 / Products by LeeqTech</p>
              <h2 id="products-heading">Our software products.</h2>
            </div>
            <div>
              <Link href="/products/" className="text-link">
                View all products
              </Link>
            </div>
          </div>
        )}
        {standalone && (
          <h2 id="products-heading" className="sr-only">
            Our products
          </h2>
        )}
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id} id={product.id}>
              <div className={`product-visual product-visual-${product.id}`}>
                <img
                  className="product-image"
                  alt={product.imageAlt}
                  src={product.image}
                  srcSet={`${product.image.replace('.webp', '-800.webp')} 800w, ${product.image} ${product === flagship ? 1672 : 1536}w`}
                  sizes="(max-width: 960px) 90vw, 640px"
                  width={product === flagship ? 1672 : 1536}
                  height={product === flagship ? 941 : 1024}
                  loading={standalone && product === flagship ? 'eager' : 'lazy'}
                />
              </div>
              <div className="product-copy">
                <p className="eyebrow">
                  {standalone && product === flagship ? 'Flagship · ' : ''}
                  {product.category}
                </p>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="tags">
                  {product.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="hero-actions">
                  <Link className="text-link" href={productPath(product)}>
                    Explore {product.name}
                  </Link>
                  {standalone && product === flagship && (
                    <Link href={enquiryPath(product)} className="button button-primary">
                      {product.action}
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  const steps = [
    {
      icon: MessagesSquare,
      title: 'Understand the challenge.',
      description:
        'We listen, ask the right questions and agree on what a useful outcome looks like.',
    },
    {
      icon: PanelsTopLeft,
      title: 'Build with purpose.',
      description:
        'We design and develop around your goals, with clear priorities and room for feedback.',
    },
    {
      icon: Handshake,
      title: 'Move forward together.',
      description:
        'We plan the handover, explain how things work and discuss the support you need next.',
    },
  ];
  return (
    <section className="section process-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">How we work</p>
            <h2>
              Clear thinking.
              <br />
              Practical progress.
            </h2>
          </div>
          <p>
            Good technology starts with a good conversation. Our approach keeps people and purpose
            at the centre.
          </p>
        </div>
        <div className="process-grid">
          {steps.map(({ icon: Icon, ...step }, i) => (
            <article key={step.title}>
              <div className="process-step-heading">
                <span className="icon-badge" aria-hidden="true">
                  <Icon size={25} strokeWidth={1.75} />
                </span>
                <span className="step-number">0{i + 1}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AfricaBanner() {
  return (
    <section className="africa-banner">
      <img
        src="/optimised/african-city-panorama.webp"
        width="2172"
        height="724"
        alt="African city skyline at dusk"
        loading="lazy"
      />
      <div className="container">
        <p className="eyebrow">Technology for a brighter Africa</p>
        <h2>
          Ideas travel.
          <br />
          Opportunity grows.
        </h2>
        <p>
          Celebrating the talent and communities
          <br className="desktop-break" /> shaping Africa’s digital future.
        </p>
        <Link href="/contact/" className="button button-light">
          Let’s build together
        </Link>
      </div>
    </section>
  );
}

export function BlogSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className="section blog-section" aria-labelledby="blog-heading">
      <div className="container">
        {!standalone && (
          <div className="section-heading">
            <div>
              <p className="eyebrow">04 / Ideas & insights</p>
              <h2 id="blog-heading">A useful perspective.</h2>
            </div>
            <div>
              <p>Practical thinking on the technology decisions that matter to your business.</p>
              <Link href="/blog/" className="text-link">
                Read the blog
              </Link>
            </div>
          </div>
        )}
        {standalone && (
          <h2 id="blog-heading" className="sr-only">
            Latest articles
          </h2>
        )}
        <div className="blog-grid">
          {articles.map((article) => (
            <article className="blog-card" key={article.slug}>
              <Link
                href={`/blog/${article.slug}/`}
                className="blog-image"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src={article.image}
                  srcSet={article.imageSrcSet}
                  sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 820px) calc(50vw - 43px), (max-width: 1336px) 33vw, 395px"
                  width="1536"
                  height="1024"
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </Link>
              <div className="article-meta">
                <span>{article.category}</span>
                <span>{article.readTime}</span>
              </div>
              <h3>
                <Link href={`/blog/${article.slug}/`}>{article.title}</Link>
              </h3>
              <p>{article.description}</p>
              <Link
                href={`/blog/${article.slug}/`}
                className="text-link"
                aria-label={`Read the story — ${article.title}`}
              >
                Read the story
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      className={`section faq-section${standalone ? ' faq-standalone' : ''}`}
      aria-labelledby="faq-heading"
    >
      <div className="container faq-grid">
        <div className="faq-intro">
          <span className="icon-badge section-icon" aria-hidden="true">
            <CircleHelp size={25} strokeWidth={1.75} />
          </span>
          <p className="eyebrow">Good questions</p>
          <h2 id="faq-heading">
            Let’s make
            <br />
            things clearer.
          </h2>
          <p>A few things you might be wondering before we get started.</p>
          <Link href="/contact/" className="text-link">
            Have another question?
          </Link>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details key={faq.question} name="faq">
              <summary>
                <span className="faq-number">{String(index + 1).padStart(2, '0')}</span>
                <span>{faq.question}</span>
                <Plus size={19} aria-hidden="true" />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="section contact-section" aria-labelledby="contact-heading">
      <div className="container contact-grid">
        <div className="contact-intro">
          <p className="eyebrow">Your next chapter</p>
          <h2 id="contact-heading">
            Have an idea?
            <br />
            <span className="blue-text">Let’s build it.</span>
          </h2>
          <p className="large-copy">
            Big ambition or a small first step.
            <br />
            We’d love to hear it.
          </p>
        </div>
        <div className="contact-intro">
          <p>
            Tell us what you want to build or improve. We’ll start with a conversation about your
            goals and the people you’re building for.
          </p>
          <a
            className="button button-primary whatsapp-button"
            href={company.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Chat on WhatsApp
          </a>
          <Contacts />
        </div>
      </div>
    </section>
  );
}

export function ContactCTA() {
  return (
    <section className="contact-cta">
      <div className="container">
        <div>
          <p className="eyebrow">Good ideas deserve a start</p>
          <h2>
            What could we
            <br />
            build together?
          </h2>
        </div>
        <div>
          <p>Let’s turn your next technology challenge into a clear, practical plan.</p>
          <Link href="/contact/" className="button button-light">
            <MessageCircle size={18} aria-hidden="true" />
            Start a conversation
          </Link>
        </div>
      </div>
    </section>
  );
}
