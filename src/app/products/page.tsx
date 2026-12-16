import type { Metadata } from 'next';
import { ContactCTA, PageIntro, ProductsSection } from '@/components/Sections';
export const metadata: Metadata = {
  title: 'Products',
  description:
    'Explore LeeqTech’s products: HabConnect for community, OrganizeMe for organisation, and Guad Books for accounting and tax compliance.',
};
export default function Products() {
  return (
    <>
      <PageIntro
        label="Made with purpose"
        title="Everyday challenges."
        accent="Thoughtful solutions."
        description="We build our own digital products: HabConnect, OrganizeMe and Guad Books. From community and organisation to accounting and tax compliance, each starts with a practical need."
      />
      <ProductsSection standalone />
      <ContactCTA />
    </>
  );
}
