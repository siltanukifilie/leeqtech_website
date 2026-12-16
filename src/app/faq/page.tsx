import type { Metadata } from 'next';
import { ContactCTA, FAQSection, PageIntro } from '@/components/Sections';
export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Answers to your questions about working with LeeqTech, our services and getting started.',
};
export default function FAQ() {
  return (
    <>
      <PageIntro
        label="Frequently asked questions"
        title="A little clarity"
        accent="goes a long way."
        description="Get to know how we work, what we offer and what to expect when you start a conversation with LeeqTech."
      />
      <FAQSection standalone />
      <ContactCTA />
    </>
  );
}
