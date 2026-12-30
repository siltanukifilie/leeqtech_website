import { pageMeta } from '@/lib/seo';
import Policy from '@/components/Policy';
export const metadata = pageMeta(
  '/cookie-policy/',
  'Cookie policy',
  'Learn about website security checks, browser storage and cookie controls on LeeqTech.',
);
export default function Cookies() {
  return (
    <Policy
      title="Cookie policy"
      sections={[
        [
          'Website storage',
          'Cookies are small records a website can store in your browser. Our website code does not set advertising or analytics cookies. Chat messages and carousel controls use temporary page memory and reset on a full reload.',
        ],
        [
          'Security and external services',
          'Cloudflare may use essential cookies or browser signals to protect the site and verify form submissions. Our site serves its own fonts. When you follow links to outside services such as WhatsApp, their own cookie policies apply.',
        ],
        [
          'Your browser settings',
          'You can inspect, block or remove cookies through your browser settings. Blocking necessary security checks may prevent a form submission. You can always email us directly.',
        ],
      ]}
    />
  );
}
