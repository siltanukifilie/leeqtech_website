import type { Metadata } from 'next';
import ContactPage from '@/components/ContactPage';
export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start a conversation with LeeqTech about your next technology project. Based in Rwanda, working across Africa.',
};
export default function Contact() {
  return <ContactPage />;
}
