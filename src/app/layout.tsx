import type { Metadata, Viewport } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LegacyNavigation from '@/components/LegacyNavigation';
import SiteMotion from '@/components/SiteMotion';
import DigitalBackground from '@/components/DigitalBackground';
import LeeqChatbot from '@/components/LeeqChatbot';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.leeqtech.org'),
  title: { default: 'LeeqTech', template: '%s | LeeqTech' },
  description:
    'LeeqTech builds digital products from Rwanda and helps organisations across Africa with development, AI, data, IT, automation and technology consulting.',
  openGraph: {
    siteName: 'LeeqTech',
    type: 'website',
    images: [
      {
        url: '/assets/photos/rwandan-technology-team.png',
        alt: 'People collaborating on technology',
      },
    ],
  },
  icons: { icon: '/assets/leeq-symbol.png', apple: '/assets/leeq-symbol.png' },
};
export const viewport: Viewport = { themeColor: '#153B39' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <LegacyNavigation />
        <SiteMotion />
        <DigitalBackground />
        <LeeqChatbot />
      </body>
    </html>
  );
}
