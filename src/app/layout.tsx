import { company } from '@/config/company';
import { CompanySchema } from '@/lib/seo';
import type { Metadata, Viewport } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LegacyNavigation from '@/components/LegacyNavigation';
import SiteMotion from '@/components/SiteMotion';
import DigitalBackground from '@/components/DigitalBackground';
import LeeqChatbot from '@/components/LeeqChatbot';
import './globals.css';
import './products.css';

export const metadata: Metadata = {
  metadataBase: new URL(company.origin),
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
  icons: { icon: '/optimised/leeq-symbol.webp', apple: '/assets/leeq-symbol.png' },
};
export const viewport: Viewport = { themeColor: '#153B39' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth">
      <head>
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/optimised/outfit.woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/optimised/inter.woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <CompanySchema />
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
