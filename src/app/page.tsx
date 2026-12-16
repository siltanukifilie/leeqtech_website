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

export default function Home() {
  return (
    <>
      <section className="home-hero container" aria-labelledby="home-heading">
        <HeroCarousel />
        <div className="hero-intro">
          <p className="eyebrow">People. Possibility. Progress.</p>
          <h1 id="home-heading">
            African ambition.
            <span>Powered by technology.</span>
          </h1>
          <div className="hero-description">
            <p>
              From Rwanda, we build our own digital products and help organisations across Africa
              turn ideas into useful web, mobile and AI solutions.
            </p>
            <div className="hero-actions">
              <Link href="/products/" className="button button-primary">
                Explore our products
              </Link>
              <Link href="/contact/" className="text-link">
                Let’s build together
              </Link>
            </div>
          </div>
        </div>
      </section>
      <AboutSection />
      <ServicesSection />
      <ProductsSection />
      <ProcessSection />
      <AfricaBanner />
      <BlogSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}
