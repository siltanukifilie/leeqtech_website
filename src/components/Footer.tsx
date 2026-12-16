import Link from 'next/link';
import Brand from './Brand';

const socialPaths: Record<string, string> = {
  Facebook:
    'M13.5 21v-8h2.8l.4-3.1h-3.2V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.3V13h2.8v8z',
  Instagram:
    'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.5-3a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z',
  X: 'M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.5 22H2.3l8.2-9.4L.8 2h6.5l4.5 6.8L18.9 2zM17.7 20h1.7L6.3 4H4.5z',
  LinkedIn:
    'M4.5 2a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM2.4 9h4.2v13H2.4zm6.7 0h4v1.8c.6-1.1 1.7-2.1 3.8-2.1 4 0 4.7 2.6 4.7 6V22h-4.2v-6.5c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3V22H9.1z',
  YouTube:
    'M23 7s-.2-1.7-1-2.4c-.9-1-1.9-1-2.3-1C16.4 3.3 12 3.3 12 3.3s-4.4 0-7.7.3c-.4 0-1.4 0-2.3 1C1.2 5.3 1 7 1 7s-.3 2-.3 4v2c0 2 .3 4 .3 4s.2 1.7 1 2.4c.9 1 2.1 1 2.6 1.1 1.9.2 7.4.2 7.4.2s4.4 0 7.7-.3c.4 0 1.4 0 2.3-1 .8-.7 1-2.4 1-2.4s.3-2 .3-4v-2c0-2-.3-4-.3-4zM9.5 15.5v-7l6.5 3.5z',
};

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p className="footer-address">Nyarugage, Kigali</p>
            <div className="footer-contact">
              <a href="mailto:info@leeqtech.com">info@leeqtech.com</a>
              <a href="tel:+250792468681">+250 792 468 681</a>
            </div>
          </div>
          <div className="footer-links">
            <p className="eyebrow">Explore</p>
            <Link href="/about/">About LeeqTech</Link>
            <Link href="/services/">Our services</Link>
            <Link href="/products/">Our products</Link>
          </div>
          <div className="footer-links">
            <p className="eyebrow">Get in touch</p>
            <Link href="/contact/">Start a conversation</Link>
            <Link href="/blog/">Ideas & insights</Link>
            <Link href="/faq/">Your questions, answered</Link>
          </div>
          <div className="footer-location">
            <p className="eyebrow">Our perspective</p>
            <p>
              Based in Rwanda.
              <br />
              Working across Africa.
            </p>
            <div className="social-icons" aria-label="Social media">
              <span className="sr-only">Social profiles are not linked yet.</span>
              {Object.entries(socialPaths).map(([label, path]) => (
                <button key={label} type="button" disabled aria-label={label}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={path} />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} LeeqTech. All rights reserved.</p>
          <p>People. Possibility. Progress.</p>
        </div>
      </div>
    </footer>
  );
}
