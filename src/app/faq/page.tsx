import { faqs } from '@/lib/content';
import { Schema } from '@/lib/seo';
import { pageMeta } from '@/lib/seo';
import { ContactCTA, FAQSection, PageIntro } from '@/components/Sections';
export const metadata = pageMeta(
  '/faq/',
  'FAQ',
  'Answers to your questions about working with LeeqTech, our services and getting started.',
);
export default function FAQ() {
  return (
    <>
      <PageIntro
        label="Frequently asked questions"
        title="A little clarity"
        accent="goes a long way."
        description="Get to know how we work, what we offer and what to expect when you start a conversation with LeeqTech."
      />
      <Schema
        data={{
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        }}
      />
      <FAQSection standalone />
      <ContactCTA />
    </>
  );
}
