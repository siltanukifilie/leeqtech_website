import { pageMeta } from '@/lib/seo';
import Policy from '@/components/Policy';
export const metadata = pageMeta(
  '/terms-of-use/',
  'Terms of use',
  'Conditions for using the LeeqTech website, product previews and external links.',
);
export default function Terms() {
  return (
    <Policy
      title="Terms of use"
      sections={[
        [
          'Using this site',
          'Use this website to explore our products and services or contact our team. Please provide accurate information and respect the privacy of others. Do not disrupt the site, send spam or attempt unauthorised access.',
        ],
        [
          'Content and ownership',
          'Leeq Technologies LTD and its licensors retain their rights in this website, its software, writing, illustrations and branding. Ask for permission before reusing material beyond what applicable law allows.',
        ],
        [
          'Products and availability',
          'Descriptions and illustrations may show planned capabilities. Product scope, release dates and pricing may change. A demo request does not create a subscription or service contract. Separate agreements govern paid services.',
        ],
        [
          'Financial information',
          'General information on this website cannot account for your individual circumstances. Confirm relevant obligations with the responsible authority or a qualified professional before relying on a calculation or filing a return.',
        ],
        [
          'External sites and limitations',
          'Other websites and messaging providers manage their own content and terms. We may update or interrupt this site for maintenance and cannot guarantee continuous availability or error-free content. These terms preserve rights that cannot be excluded under applicable law.',
        ],
      ]}
    />
  );
}
