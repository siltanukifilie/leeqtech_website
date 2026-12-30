import { pageMeta } from '@/lib/seo';
import { BlogSection, ContactCTA, PageIntro } from '@/components/Sections';
export const metadata = pageMeta(
  '/blog/',
  'Blog',
  'Practical ideas about AI, data and automation for your business. The LeeqTech blog.',
);
export default function Blog() {
  return (
    <>
      <PageIntro
        label="The LeeqTech blog"
        title="Ideas for"
        accent="what’s next."
        description="Fresh perspectives. Useful questions. Practical guidance to help you make technology work for your business."
      />
      <BlogSection standalone />
      <ContactCTA />
    </>
  );
}
