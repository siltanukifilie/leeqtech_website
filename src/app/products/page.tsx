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

        description="Explore Guad Books, our flagship accounting platform, alongside OrganizeMe and HabConnect."
      />
      <ProductsSection standalone />
      <ContactCTA />
    </>
  );
}
