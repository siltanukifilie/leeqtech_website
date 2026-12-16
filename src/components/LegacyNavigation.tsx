'use client';
import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export default function LegacyNavigation() {
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);
  useEffect(() => {
    if (pathname !== '/') return;
    const navigate = () => {
      const hash = window.location.hash.slice(1);
      if (['about', 'services', 'products', 'blog', 'faq', 'contact'].includes(hash))
        router.replace(`/${hash}/`);
      else if (hash.startsWith('service-')) router.replace(`/services/#${hash}`);
    };
    navigate();
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, [pathname, router]);
  return null;
}
