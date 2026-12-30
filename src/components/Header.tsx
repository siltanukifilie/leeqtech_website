'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, X, MessageCircle, ChevronDown } from 'lucide-react';
import Brand from './Brand';

import { products, productPath } from '@/lib/products';
const navigation = [
  ['Home', '/'],
  ['Products', '/products/'],
  ['Services', '/services/'],
  ['About', '/about/'],
  ['Insights', '/blog/'],
  ['FAQ', '/faq/'],
] as const;

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [expanded, expand] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const productButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const dismiss = (event: Event) => {
      if (!menu.current?.contains(event.target as Node)) expand(false);
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, []);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    setOpen(false);
    expand(false);
  }, [pathname]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && expanded) {
        expand(false);
        productButton.current?.focus();
        return;
      }
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, expanded]);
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
          {navigation.map(([label, href]) =>
            label === 'Products' ? (
              <div className="nav-products" key={href} ref={menu}>
                <button
                  type="button"
                  aria-label="Products menu"
                  aria-expanded={expanded}
                  aria-controls="product-options"
                  ref={productButton}
                  onClick={() => expand(!expanded)}
                >
                  {label}
                  <ChevronDown size={16} aria-hidden />
                </button>
                <div id="product-options" hidden={!expanded}>
                  {[...products.map((p) => [p.name, productPath(p)]), ['All products', href]].map(
                    ([name, path]) => (
                      <Link
                        key={path}
                        aria-current={pathname === path ? 'page' : undefined}
                        href={path}
                        onClick={() => {
                          expand(false);
                          setOpen(false);
                        }}
                      >
                        {name}
                      </Link>
                    ),
                  )}
                </div>
              </div>
            ) : (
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
            ),
          )}
          <Link
            href="/contact/"
            className="button button-primary nav-contact"
            onClick={() => setOpen(false)}
            aria-current={active('/contact/') ? 'page' : undefined}
          >
            <MessageCircle size={17} aria-hidden="true" />
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
