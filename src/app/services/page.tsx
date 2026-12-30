import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import { ContactCTA, PageIntro, ProcessSection, ServicesSection } from '@/components/Sections';
import { services } from '@/lib/content';
export const metadata = pageMeta(
  '/services/',
  'Services',
  'Consulting, web and mobile development, AI, data engineering, IT solutions and automation from LeeqTech.',
);
export default function Services() {
  return (
    <>
      <PageIntro
        label="Our expertise"
        title="Built around your goals."
        accent="Ready for what’s next."
        description="We can help you plan a project, build a web or mobile app, connect your IT systems, organise your data or automate work with AI."
      />
      <nav className="service-jump-links container" aria-label="Explore a service">
        {services.map((service) => (
          <Link href={`#service-${service.id}`} key={service.id}>
            {service.shortTitle}
          </Link>
        ))}
      </nav>
      <ServicesSection detailed />
      <ProcessSection />
      <ContactCTA />
    </>
  );
}
