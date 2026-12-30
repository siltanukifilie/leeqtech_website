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
  'Leeq Technologies | AI-powered software in Rwanda',
  'Discover Guad Books, our flagship accounting platform for Rwandan businesses, and software for productivity and community connections.',
  '/optimised/guad-books.webp',
  'Guad Books by LeeqTech',
);
export default function Home() {
  return (
    <>
      <section className="home-hero container" aria-labelledby="home-heading">
        <HeroCarousel />
        <div className="hero-intro">
          <p className="eyebrow">Built in Rwanda. Designed for Africa.</p>
          <h1 id="home-heading">
            Intelligent software
            <span>for Africa’s future.</span>
          </h1>
          <div className="hero-description">
            <p>
              LeeqTech builds software for businesses and communities across Africa. Our flagship
              product, Guad Books, brings AI to accounting and tax preparation for Rwandan
              businesses.
            </p>
            <div className="hero-actions">
              <Link href="/products/guad-books/" className="button button-primary">
                Explore Guad Books
              </Link>
              <Link href="/products/" className="text-link">
                All products
              </Link>
            </div>
          </div>
        </div>
      </section>
      <AboutSection />
      <ProductsSection />
      <Recognition />
      <ServicesSection />
      <ProcessSection />
      <AfricaBanner />
      <BlogSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
