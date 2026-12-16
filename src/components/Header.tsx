'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import Brand from './Brand';

const navigation = [
  ['Home', '/'],
  ['About', '/about/'],
  ['Services', '/services/'],
  ['Products', '/products/'],
  ['Blog', '/blog/'],
  ['FAQ', '/faq/'],
] as const;

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  const active = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href.slice(0, -1));
  return (
    <header className="site-header">
      <div className="header-inner container">
        <Brand />
        <button
          className="menu-toggle"
          type="button"
          ref={toggleRef}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
        <nav
          id="main-navigation"
          className={`main-navigation${open ? ' is-open' : ''}`}
          aria-label="Main navigation"
        >
          {navigation.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={active(href) ? 'page' : undefined}
              onClick={() => {
                setOpen(false);
                if (active(href)) window.scrollTo({ top: 0, behavior: 'instant' });
              }}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/contact/"
            className="button button-primary nav-contact"
            onClick={() => setOpen(false)}
            aria-current={active('/contact/') ? 'page' : undefined}
          >
            <MessageCircle size={17} aria-hidden="true" />
            Let’s talk
          </Link>
        </nav>
      </div>
    </header>
  );
}
