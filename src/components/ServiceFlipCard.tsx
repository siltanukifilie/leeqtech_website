'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { Check, FlipHorizontal2 } from 'lucide-react';
import type { Service } from '@/lib/content';
import ServiceIcon from './ServiceIcon';
import './service-flip-card.css';

export default function ServiceFlipCard({
  service,
  flipped,
  onToggle,
}: {
  service: Service;
  flipped: boolean;
  onToggle: () => void;
}) {
  const focusAfterFlip = useRef(false);
  const frontToggle = useRef<HTMLButtonElement>(null);
  const backToggle = useRef<HTMLButtonElement>(null);
  const title = service.id === 'development' ? 'Web & mobile apps' : service.title;
  const cardId = `service-${service.id}`;
  const exploreLabel = `Explore ${['AI', 'IT'].includes(service.shortTitle) ? service.shortTitle : service.shortTitle.toLowerCase()}`;

  function turnCard() {
    focusAfterFlip.current = true;
    onToggle();
  }

  useEffect(() => {
    if (!focusAfterFlip.current) return;
    focusAfterFlip.current = false;
    // A card closed by another card must not steal the user's focus.
    const target = flipped ? backToggle.current : frontToggle.current;
    target?.focus({ preventScroll: true });
  }, [flipped]);

  return (
    <article
      className="service-card service-flip-card"
      id={cardId}
      data-flipped={flipped}
      aria-labelledby={`${cardId}-${flipped ? 'back' : 'front'}-title`}
      onClick={(event) => {
        // Keep the card's empty area tappable while its faces are rotating.
        if (event.target instanceof Element && event.target.closest('a, button')) return;
        turnCard();
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && flipped) {
          event.preventDefault();
          turnCard();
        }
      }}
    >
      <div className="service-flip-tilt">
        <div className="service-flip-inner">
          <div
            className="service-flip-face service-flip-front"
            aria-hidden={flipped}
            inert={flipped}
          >
            <button
              type="button"
              className="service-flip-toggle"
              ref={frontToggle}
              aria-expanded={flipped}
              aria-controls={`${cardId}-details`}
              onClick={turnCard}
            >
              <span className="sr-only">Show {title} details</span>
            </button>
            <div className="service-symbol">
              <span className="service-card-icon" aria-hidden="true">
                <ServiceIcon id={service.id} size={30} />
              </span>
            </div>
            <h3 id={`${cardId}-front-title`}>{title}</h3>
            <p>{service.summary}</p>
            <span className="service-flip-hint" aria-hidden="true">
              <FlipHorizontal2 size={20} />
            </span>
          </div>
          <div
            className="service-flip-face service-flip-back"
            id={`${cardId}-details`}
            aria-hidden={!flipped}
            inert={!flipped}
          >
            <button
              type="button"
              className="service-flip-toggle"
              ref={backToggle}
              onClick={turnCard}
            >
              <span className="sr-only">Show {title} summary</span>
            </button>
            <h3 id={`${cardId}-back-title`}>{title}</h3>
            <ul className="service-flip-list">
              {service.includes.map((item) => (
                <li key={item}>
                  <Check size={17} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="service-flip-actions">
              <Link className="text-link" href={`/services/#${cardId}`}>
                {exploreLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
