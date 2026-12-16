'use client';

import Link from 'next/link';
import { Pause, Play } from 'lucide-react';
import { useEffect, useId, useRef, useState, type PointerEvent } from 'react';
import { services } from '@/lib/content';
import ServiceIcon from './ServiceIcon';
import './hero-carousel.css';

const slides = services;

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
      setActiveIndex(nextIndex);
    }, ROTATION_DELAY);
    return () => window.clearTimeout(timer);
  }, [activeIndex, canPlay, cycle]);

  const stopped = isPaused || keyboardPaused;

  function advanceSlide() {
    const nextIndex = (activeIndex + 1) % slides.length;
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
      aria-label="Explore our services"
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
        aria-label="Service slideshow. Double-tap or press Enter to show the next service."
        aria-keyshortcuts="Enter Space ArrowRight"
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
          if (['Enter', ' ', 'ArrowRight'].includes(event.key)) {
            event.preventDefault();
            advanceSlide();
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
              <img
                className="hero-carousel__photo"
                ref={(element) => {
                  imageRefs.current[index] = element;
                }}
                src={slide.image}
                alt={slide.imageAlt}
                width="1500"
                height="1000"
                loading="eager"
                fetchPriority={index === 0 ? 'high' : 'low'}
                style={{ objectPosition: slide.imagePosition }}
              />
              <div className="hero-carousel__shade" aria-hidden="true" />
              <div className="hero-carousel__category">
                <ServiceIcon id={slide.id} size={20} />
                {slide.title}
              </div>
              <div className="hero-carousel__caption">
                <h2>{slide.headline}</h2>
                <p>{slide.description}</p>
                <Link href={`/services/#service-${slide.id}`} tabIndex={active ? 0 : -1}>
                  Explore{' '}
                  {slide.id === 'ai'
                    ? 'AI'
                    : slide.id === 'it'
                      ? 'IT solutions'
                      : slide.shortTitle.toLowerCase()}
                </Link>
              </div>
            </article>
          );
        })}
        <button
          className="hero-carousel__rotation"
          type="button"
          disabled={reducedMotion}
          aria-label={
            reducedMotion
              ? 'Automatic slides are off for reduced motion'
              : stopped
                ? 'Play service slideshow'
                : 'Pause service slideshow'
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
