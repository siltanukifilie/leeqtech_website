'use client';
import { useEffect, useState } from 'react';
import ContactForm from './ContactForm';
import { Mail, MessageCircle, MapPin, Phone } from 'lucide-react';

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
            Have an idea?
            <br />
            <span>Let’s build it.</span>
          </h1>
          <p className="large-copy">Tell us what’s on your mind.</p>
          <p>
            Whether you’re starting something new or improving what you have, we’ll help you explore
            the next step.
          </p>
          <a
            href="https://wa.me/250792468682?text=Hello%20LeeqTech%2C%20I%27d%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="button button-primary whatsapp-button"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Chat on WhatsApp
          </a>
          <div className="contact-details">
            <a className="contact-detail" href="tel:+250792468681">
              <Phone size={16} aria-hidden="true" />
              +250 792 468 681
            </a>
            <a className="contact-detail" href="mailto:info@leeqtech.com">
              <Mail size={16} aria-hidden="true" />
              info@leeqtech.com
            </a>
            <div className="contact-detail">
              <MapPin size={17} aria-hidden="true" />
              Nyarugage, Kigali
            </div>
          </div>
        </div>
        <ContactForm initialService={service} initialProduct={product} />
      </div>
    </section>
  );
}
