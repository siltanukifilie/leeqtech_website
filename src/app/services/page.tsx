import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactCTA, PageIntro, ProcessSection, ServicesSection } from '@/components/Sections';
import { services } from '@/lib/content';
export const metadata: Metadata = {
  title: 'Services',
  description:
    'Consulting, web and mobile development, AI, data engineering, IT solutions and automation from LeeqTech.',
};
export default function Services() {
  return (
    <>
      <PageIntro
        label="Our expertise"
        title="Built around your goals."
        accent="Ready for what’s next."
        description="A clear plan. The right tools. A useful outcome. Explore how we can help you build, connect and improve your technology."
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
