import { pageMeta } from '@/lib/seo';
import Policy from '@/components/Policy';
export const metadata = pageMeta(
  '/privacy-policy/',
  'Privacy policy',
  'How Leeq Technologies LTD handles website enquiries, verification and your privacy requests.',
);
export default function Privacy() {
  return (
    <Policy
      title="Privacy policy"
      sections={[
        [
          'Who handles your information',
          'Leeq Technologies LTD manages this website in Kigali, Rwanda. This notice covers visits and enquiries. Individual software products may have separate notices when you sign up.',
        ],
        [
          'Contacting us',
          'We use your name, email, topic, message, consent and any organisation or product you specify to respond and follow up. Providing details is voluntary. We need the required form fields to handle a submission. Please leave out passwords, tax records and sensitive financial information.',
        ],
        [
          'Where your information goes',
          'Cloudflare delivers this site and may process network and browser details for security. When the form is active, Turnstile checks for automated submissions and Supabase stores accepted enquiries. Email and WhatsApp have their own providers and privacy settings. These services may process information outside Rwanda. Contact us for details of processing locations and safeguards.',
        ],
        [
          'LeeQ chat',
          'The website assistant matches questions to replies in your browser. It does not automatically send your chat to our team. Choosing an email link opens a draft in your mail app. You decide whether to send it.',
        ],
        [
          'Retention and choices',
          'We keep contact information for as long as needed to handle your request and follow-up, subject to applicable record-keeping obligations. You may request access, correction, a copy, restriction or deletion of your information, object to processing or withdraw consent. Withdrawal does not change prior lawful processing. We may need to confirm your identity. You may raise concerns with Rwanda’s Data Protection and Privacy Office.',
        ],
      ]}
    />
  );
}
