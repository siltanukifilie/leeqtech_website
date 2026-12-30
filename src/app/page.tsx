import Link from 'next/link';
import HeroCarousel from '@/components/HeroCarousel';
import {
  AboutSection,
  AfricaBanner,
  BlogSection,
  ContactSection,
  FAQSection,
  ProcessSection,
  ProductsSection,
  ServicesSection,
} from '@/components/Sections';

import { Recognition } from '@/components/Company';
import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta(
  '/',
  'Technology services and software products in Rwanda',
  'LeeqTech provides technology consulting, web and mobile development, AI, data engineering, IT and automation across Africa. Explore our services and products.',
  '/assets/photos/services/consulting-v3.webp',
  'A technology consultant discussing a project with clients in Kigali',
);
export default function Home() {
  return (
    <>
      <section className="home-hero container" aria-labelledby="home-heading">
        <HeroCarousel />
        <div className="hero-intro">
          <p className="eyebrow">Built in Rwanda. Designed for Africa.</p>
          <h1 id="home-heading">
            Technology services
            <span>and digital products.</span>
          </h1>
          <div className="hero-description">
            <p>
              From our base in Kigali, we help organisations across Africa plan and build software,
              connect their systems and automate everyday work. We also develop our own products for
              accounting, productivity and community life.
            </p>
            <div className="hero-actions">
              <Link href="/contact/" className="button button-primary">
                Discuss a project
              </Link>
              <Link href="/products/" className="text-link">
                Our products
              </Link>
            </div>
          </div>
        </div>
      </section>
      <ServicesSection />
      <ProductsSection />
      <AboutSection />
      <Recognition />
      <ProcessSection />
      <AfricaBanner />
      <BlogSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
