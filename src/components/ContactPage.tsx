'use client';
import { useEffect, useState } from 'react';
import ContactForm from './ContactForm';
import { Contacts } from './Company';
import { company } from '@/config/company';
import { MessageCircle } from 'lucide-react';

export default function ContactPage() {
  const [service, setService] = useState<string>();
  const [product, setProduct] = useState<string>();
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    setService(query.get('service') || undefined);
    setProduct(query.get('product') || undefined);
  }, []);
  return (
    <section className="section contact-section contact-page">
      <div className="container contact-grid">
        <div className="contact-intro">
          <p className="eyebrow">Let’s make it happen</p>
          <h1>
            Get in touch.
            <br />
            <span>Let’s talk.</span>
          </h1>
          <p className="large-copy">Tell us what’s on your mind.</p>
          <p>
            Tell us about your project, ask which service fits your needs or get in touch about one
            of our products.
          </p>
          <a
            href={company.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-primary whatsapp-button"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Chat on WhatsApp
          </a>
          <Contacts />
        </div>
        <ContactForm
          key={JSON.stringify([service, product])}
          initialService={service}
          initialProduct={product}
        />
      </div>
    </section>
  );
}
