import Link from 'next/link';
import Brand from './Brand';
import { company, leadership, mail } from '@/config/company';
import { products, productPath } from '@/lib/products';
import { services } from '@/lib/content';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p className="footer-address">{company.location}</p>
            <div className="footer-contact">
              <a href={mail()}>{company.email}</a>
              <a href={'tel:' + company.phone.replaceAll(' ', '')}>{company.phone}</a>
              <a href={company.whatsapp}>WhatsApp</a>
              {company.social.map((item) => (
                <a key={item.url} href={item.url}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div className="footer-links">
            <p className="eyebrow">Services</p>
            {services.map((s) => (
              <Link key={s.id} href={`/services/#service-${s.id}`}>
                {s.title}
              </Link>
            ))}
          </div>
          <div className="footer-links">
            <p className="eyebrow">Products</p>
            {products.map((p) => (
              <Link key={p.id} href={productPath(p)}>
                {p.name}
              </Link>
            ))}
            <Link href="/products/">All products</Link>
          </div>
          <div className="footer-links">
            <p className="eyebrow">Company</p>
            <Link href="/about/">About us</Link>
            {leadership.length > 0 && <Link href="/about/#leadership">Leadership</Link>}
            <Link href="/contact/">Contact</Link>
            <Link href="/blog/">Insights</Link>
            <Link href="/faq/">FAQs</Link>
            <Link href="/privacy-policy/">Privacy policy</Link>
            <Link href="/terms-of-use/">Terms of use</Link>
            <Link href="/cookie-policy/">Cookie policy</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {company.legalName}. All rights reserved.
          </p>
          <p>{company.slogan}</p>
        </div>
      </div>
    </footer>
  );
}
