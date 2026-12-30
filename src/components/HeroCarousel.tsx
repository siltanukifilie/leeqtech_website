'use client';

import Link from 'next/link';
import { Pause, Play, ChevronLeft, ChevronRight, BookOpen, Folders, Users } from 'lucide-react';
import { useEffect, useId, useRef, useState, type PointerEvent } from 'react';
import { services } from '@/lib/content';
import { products, flagship, productPath } from '@/lib/products';
import { Sparkles, PanelsTopLeft, Handshake } from 'lucide-react';
import './hero-carousel.css';

const serviceSlides = {
  consulting: {
    title: 'Technology services',
    headline: 'Software built around your business.',
    description:
      'We help you choose the right technology, build web and mobile apps, connect your systems and automate routine tasks.',
    Icon: Handshake,
    cta: 'Explore our services',
    href: '/services/',
  },
  development: {
    title: 'Web & mobile development',
    headline: 'From prototype to launch.',
    description:
      'Give customers a place to book appointments, track orders or manage their accounts. We design and build the app with your team.',
    Icon: PanelsTopLeft,
    cta: 'Discuss your app',
    href: '/contact/?service=Development',
  },
  ai: {
    title: 'AI & automation',
    headline: 'Spend less time searching for answers.',
    description:
      'We build AI assistants that help your team find information in company documents and automate routine reports.',
    Icon: Sparkles,
    cta: 'Explore AI services',
    href: '/services/#service-ai',
  },
};

const slides = [
  ...services.flatMap((service) => {
    const { id } = service;
    if (id !== 'consulting' && id !== 'development' && id !== 'ai') return [];
    return [{ ...service, ...serviceSlides[id], srcSet: undefined }];
  }),
  ...products.map((p, i) => ({
    id: p.id,
    title: p.name,
    headline: p.headline,
    description: p.description,
    image: p.image,
    srcSet: `${p.image.replace('.webp', '-800.webp')} 800w, ${p.image} ${p === flagship ? 1672 : 1536}w`,
    imagePosition: p.position,
    imageAlt: p.imageAlt,
    href: productPath(p),
    cta: 'Explore ' + p.name,
    Icon: [BookOpen, Folders, Users][i],
  })),
];

const ROTATION_DELAY = 5 * 1000;
const DOUBLE_TAP_DELAY = 450;

function isInteractiveTarget(target: EventTarget | null) {
  return target instanceof Element && !!target.closest('a, button, input, select, textarea');
}

export default function HeroCarousel() {
  const instanceId = useId();
  const carouselRef = useRef<HTMLElement>(null);
  const imageRefs = useRef<Array<HTMLImageElement | null>>([]);
  const pointerDown = useRef<{
    id: number;
    x: number;
    y: number;
    time: number;
    moved: boolean;
  } | null>(null);
  const lastTap = useRef<{ x: number; y: number; time: number; type: string } | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [keyboardPaused, setKeyboardPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [pageVisible, setPageVisible] = useState(false);
  const [inView, setInView] = useState(false);
  const [cycle, setCycle] = useState(0);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReducedMotion(preference.matches);
    const updateVisibility = () => setPageVisible(document.visibilityState === 'visible');
    updatePreference();
    updateVisibility();
    preference.addEventListener('change', updatePreference);
    document.addEventListener('visibilitychange', updateVisibility);

    return () => {
      preference.removeEventListener('change', updatePreference);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    const element = carouselRef.current;
    if (!element) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= 0.15),
      { threshold: [0, 0.15] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Fetch the following slide only after the initial visual has painted.
  const [preload, setPreload] = useState(false);
  const [previous, setPrevious] = useState<number>();
  useEffect(() => {
    if (reducedMotion || !inView) return;
    const id = window.setTimeout(() => setPreload(true), 1600);
    return () => window.clearTimeout(id);
  }, [inView, reducedMotion]);
  const canPlay = !isPaused && !keyboardPaused && !reducedMotion && pageVisible && inView;

  useEffect(() => {
    if (!canPlay) return;
    const timer = window.setTimeout(() => {
      const nextIndex = (activeIndex + 1) % slides.length;
      const image = imageRefs.current[nextIndex];
      if (image && !image.complete) {
        setCycle((value) => value + 1);
        return;
      }
      setPrevious(activeIndex);
      setActiveIndex(nextIndex);
    }, ROTATION_DELAY);
    return () => window.clearTimeout(timer);
  }, [activeIndex, canPlay, cycle]);

  const stopped = isPaused || keyboardPaused;

  function advanceSlide(direction = 1) {
    const nextIndex = (activeIndex + direction + slides.length) % slides.length;
    setPrevious(activeIndex);
    setActiveIndex(nextIndex);
    setCycle((value) => value + 1);
    setAnnouncement(`${slides[nextIndex].title}, slide ${nextIndex + 1} of ${slides.length}.`);
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || isInteractiveTarget(event.target)) {
      pointerDown.current = null;
      lastTap.current = null;
      return;
    }
    pointerDown.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      time: event.timeStamp,
      moved: false,
    };
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = pointerDown.current;
    pointerDown.current = null;
    if (
      !start ||
      !event.isPrimary ||
      start.id !== event.pointerId ||
      start.moved ||
      event.timeStamp - start.time > 350 ||
      Math.hypot(event.clientX - start.x, event.clientY - start.y) > 12 ||
      isInteractiveTarget(event.target)
    ) {
      lastTap.current = null;
      return;
    }
    const previous = lastTap.current;
    if (
      previous &&
      previous.type === event.pointerType &&
      event.timeStamp - previous.time <= DOUBLE_TAP_DELAY &&
      Math.hypot(event.clientX - previous.x, event.clientY - previous.y) <= 28
    ) {
      lastTap.current = null;
      advanceSlide();
    } else {
      lastTap.current = {
        x: event.clientX,
        y: event.clientY,
        time: event.timeStamp,
        type: event.pointerType,
      };
    }
  }

  return (
    <section
      className="hero-carousel"
      ref={carouselRef}
      aria-label="Explore services and products"
      aria-roledescription="carousel"
      onFocusCapture={(event) => {
        if (event.target.matches(':focus-visible')) setKeyboardPaused(true);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardPaused(false);
      }}
    >
      <div
        className="hero-carousel__stage"
        tabIndex={0}
        role="group"
        aria-label="Slideshow. Use the arrow keys to change slides."
        aria-keyshortcuts="Enter Space ArrowRight ArrowLeft"
        onPointerDown={handlePointerDown}
        onPointerMove={(event) => {
          const start = pointerDown.current;
          if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 12) {
            start.moved = true;
            lastTap.current = null;
          }
        }}
        onPointerUp={handlePointerUp}
        onDoubleClick={(event) => {
          if (!isInteractiveTarget(event.target)) event.preventDefault();
        }}
        onKeyDown={(event) => {
          if (
            event.target !== event.currentTarget ||
            event.repeat ||
            event.altKey ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey
          )
            return;
          if (['Enter', ' ', 'ArrowRight', 'ArrowLeft'].includes(event.key)) {
            event.preventDefault();
            advanceSlide(event.key === 'ArrowLeft' ? -1 : 1);
          }
        }}
        onPointerCancel={() => {
          pointerDown.current = null;
          lastTap.current = null;
        }}
      >
        {slides.map((slide, index) => {
          const active = index === activeIndex;
          return (
            <article
              className={`hero-carousel__slide${active ? ' is-active' : ''}`}
              key={slide.id}
              id={`${instanceId}-${slide.id}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}: ${slide.title}`}
              aria-hidden={!active}
              inert={!active}
            >
              {(active ||
                (preload && (activeIndex + 1) % slides.length === index) ||
                previous === index) && (
                <img
                  className="hero-carousel__photo"
                  ref={(element) => {
                    imageRefs.current[index] = element;
                  }}
                  src={slide.image}
                  srcSet={slide.srcSet}
                  data-slide={slide.id}
                  sizes="(max-width: 700px) 396px, (max-width: 1300px) 94vw, 1240px"
                  alt={slide.imageAlt}
                  width="1500"
                  height="1000"
                  loading="eager"
                  fetchPriority={index === 0 ? 'high' : 'low'}
                  style={{ objectPosition: slide.imagePosition }}
                />
              )}
              <div className="hero-carousel__shade" aria-hidden="true" />
              <div className="hero-carousel__category">
                <slide.Icon size={20} aria-hidden />
                {slide.title}
              </div>
              <div className="hero-carousel__caption">
                <h2>{slide.headline}</h2>
                <p>{slide.description}</p>
                <Link prefetch={false} href={slide.href} tabIndex={active ? 0 : -1}>
                  {slide.cta}
                </Link>
              </div>
            </article>
          );
        })}
        <div className="slide-controls">
          <button
            type="button"
            className="hero-carousel__rotation"
            aria-label="Previous slide"
            onClick={() => advanceSlide(-1)}
          >
            <ChevronLeft size={18} aria-hidden />
          </button>
          <button
            type="button"
            className="hero-carousel__rotation"
            aria-label="Next slide"
            onClick={() => advanceSlide()}
          >
            <ChevronRight size={18} aria-hidden />
          </button>
        </div>
        <button
          className="hero-carousel__rotation"
          type="button"
          disabled={reducedMotion}
          aria-label={
            reducedMotion
              ? 'Automatic slides are off for reduced motion'
              : stopped
                ? 'Play slideshow'
                : 'Pause slideshow'
          }
          onClick={() => {
            if (stopped) {
              setIsPaused(false);
              setKeyboardPaused(false);
            } else setIsPaused(true);
          }}
        >
          {reducedMotion || stopped ? (
            <Play size={17} aria-hidden="true" />
          ) : (
            <Pause size={17} aria-hidden="true" />
          )}
        </button>
      </div>
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </section>
  );
}
