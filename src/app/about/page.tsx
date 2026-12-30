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
  'Meet Leeq Technologies LTD, a Kigali team providing technology consulting and software development across Africa and building its own digital products.',
);
export default function About() {
  return (
    <>
      <PageIntro
        label="About LeeqTech"
        title="Leeq Technologies LTD"
        description="We help organisations across Africa choose technology, build software and improve how their teams work. We also develop our own digital products."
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
