import { Team, Recognition } from '@/components/Company';
import { pageMeta } from '@/lib/seo';
import {
  AboutSection,
  AfricaBanner,
  ContactCTA,
  PageIntro,
  ProcessSection,
} from '@/components/Sections';
export const metadata = pageMeta(
  '/about/',
  'About',
  'Based in Rwanda, LeeqTech builds its own digital products and helps organisations across Africa turn technology into practical solutions.',
);
export default function About() {
  return (
    <>
      <PageIntro
        label="About LeeqTech"
        title="Leeq Technologies LTD"
        description="Based in Kigali, we build software for financial management, productivity and community connections across Africa."
      />
      <AboutSection full />
      <Team />
      <Recognition />
      <ProcessSection />
      <AfricaBanner />
      <ContactCTA />
    </>
  );
}
