'use client';

import { useState } from 'react';
import type { Service, ServiceId } from '@/lib/content';
import ServiceFlipCard from './ServiceFlipCard';

export default function ServiceFlipGrid({ services }: { services: Service[] }) {
  const [activeId, setActiveId] = useState<ServiceId | null>(null);

  return (
    <div className="service-grid">
      {services.map((service) => (
        <ServiceFlipCard
          key={service.id}
          service={service}
          flipped={activeId === service.id}
          onToggle={() => setActiveId((current) => (current === service.id ? null : service.id))}
        />
      ))}
    </div>
  );
}
