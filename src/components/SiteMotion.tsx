'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import './site-motion.css';

const entryTargets = [
  '.hero-intro > *',
  '.page-intro > *',
  '.section-heading',
  '.about-visual',
  '.about-copy',
  '.purpose-grid > article',
  '.service-card',
  '.service-detail',
  '.product-card',
  '.process-grid > article',
  '.africa-banner > .container',
  '.blog-card',
  '.faq-intro',
  '.faq-list > details',
  '.contact-intro',
  '.contact-form',
  '.contact-cta > .container > div',
  '.article-header > *',
  '.article-hero',
  '.article-body > section',
  '.footer-main > div',
].join(',');

function observeEntrances() {
  const animations = new Map<HTMLElement, Animation>();
  let elements: HTMLElement[] = [];
  let observer: IntersectionObserver | undefined;

  function reveal(element: HTMLElement, animate: boolean) {
    if (element.dataset.motionEntry === 'revealed') return;
    element.dataset.motionEntry = 'revealed';
    observer?.unobserve(element);

    if (!animate || document.visibilityState !== 'visible') return;
    const siblings = element.parentElement?.children;
    const position = siblings ? Array.from(siblings).indexOf(element) : 0;
    const animation = element.animate(
      [
        { opacity: 0, translate: '0 18px' },
        { opacity: 1, translate: '0 0' },
      ],
      {
        duration: 600,
        delay: Math.min(Math.max(position, 0), 3) * 65,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'backwards',
      },
    );
    animations.set(element, animation);
    void animation.finished.then(
      () => animations.delete(element),
      () => animations.delete(element),
    );
  }

  // Never make someone wait for an entrance to use a link or form field.
  function onFocus(event: FocusEvent) {
    if (!(event.target instanceof Element)) return;
    const element = event.target.closest<HTMLElement>('[data-motion-entry]');
    if (!element) return;
    reveal(element, false);
    animations.get(element)?.cancel();
  }

  // Let route rendering and scroll restoration settle before observing the page.
  const frame = requestAnimationFrame(() => {
    elements = Array.from(document.querySelectorAll<HTMLElement>(entryTargets));
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) reveal(entry.target as HTMLElement, true);
        }
      },
      { threshold: 0, rootMargin: '0px 0px -24px 0px' },
    );
    for (const element of elements) {
      element.dataset.motionEntry = 'pending';
      if (element.contains(document.activeElement)) reveal(element, false);
      else observer.observe(element);
    }
    document.addEventListener('focusin', onFocus);
  });

  return () => {
    cancelAnimationFrame(frame);
    observer?.disconnect();
    document.removeEventListener('focusin', onFocus);
    for (const animation of animations.values()) animation.cancel();
    animations.clear();
    for (const element of elements) delete element.dataset.motionEntry;
  };
}

export default function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (!('IntersectionObserver' in window) || !('animate' in HTMLElement.prototype)) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let stop = () => {};
    const update = () => {
      stop();
      // Elements are visible by default, including without JavaScript.
      stop = preference.matches ? () => {} : observeEntrances();
    };
    update();
    preference.addEventListener('change', update);
    return () => {
      preference.removeEventListener('change', update);
      stop();
    };
  }, [pathname]);

  return null;
}
