import type { Metadata } from 'next';
import {
  AboutSection,
  AfricaBanner,
  ContactCTA,
  PageIntro,
  ProcessSection,
} from '@/components/Sections';
export const metadata: Metadata = {
  title: 'About',
  description:
    'Based in Rwanda, LeeqTech builds its own digital products and helps organisations across Africa turn technology into practical solutions.',
};
export default function About() {
  return (
    <>
      <PageIntro
        label="About LeeqTech"
        title="Progress starts"
        accent="with people."
        description="From Rwanda, we build our own digital products and help organisations across Africa use technology to solve real problems and create new opportunities."
      />
      <AboutSection full />
      <ProcessSection />
      <AfricaBanner />
      <ContactCTA />
    </>
  );
}
