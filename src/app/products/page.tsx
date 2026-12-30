import { pageMeta } from '@/lib/seo';
import { ContactCTA, PageIntro, ProductsSection } from '@/components/Sections';
export const metadata = pageMeta(
  '/products/',
  'Products',
  'Explore LeeqTech’s products: Guad Books for accounting, OrganizeMe for productivity and HabConnect for community.',
);
export default function Products() {
  return (
    <>
      <PageIntro
        label="Software by LeeqTech"
        title="Our products."
        description="We’re building Guad Books for accounting, OrganizeMe for managing projects and HabConnect for the Ethiopian diaspora."
      />
      <ProductsSection standalone />
      <ContactCTA />
    </>
  );
}
