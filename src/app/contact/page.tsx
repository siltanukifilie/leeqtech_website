import { pageMeta } from '@/lib/seo';
import ContactPage from '@/components/ContactPage';
export const metadata = pageMeta(
  '/contact/',
  'Contact',
  'Start a conversation with LeeqTech about your next technology project. Based in Rwanda, working across Africa.',
);
export default function Contact() {
  return <ContactPage />;
}
