'use client';

import { company, mail } from '@/config/company';
import { products } from '@/lib/products';
import Link from 'next/link';
import { useEffect, useId, useRef, useState, type FormEvent } from 'react';

type ContactFormProps = { initialService?: string; initialProduct?: string };
type ContactConfig = { contactEndpoint: string; turnstileSiteKey: string };
type TurnstileOptions = {
  sitekey: string;
  theme: 'light';
  size: 'flexible';
  callback: (token: string) => void;
  'expired-callback': () => void;
  'error-callback': () => void;
};
type TurnstileApi = {
  ready: (callback: () => void) => void;
  render: (container: HTMLElement, options: TurnstileOptions) => string;
  getResponse: (widgetId: string) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};
type ContactWindow = Window & {
  turnstile?: TurnstileApi;
  LEEQ_CONFIG?: Partial<ContactConfig>;
};

const SERVICES = [
  'Consulting',
  'Development',
  'AI technology',
  'Data engineering',
  'IT solutions',
  'Automation',
  'Guad Books demonstration',
  'OrganizeMe enquiry',
  'HabConnect enquiry',
  'Product support',
  'Business partnership',
  'General enquiry',
  'Not sure yet',
] as const;
type Service = (typeof SERVICES)[number];
type FormValues = {
  name: string;
  email: string;
  service: Service | '';
  company: string;
  product: string;
  message: string;
  website: string;
  consent: boolean;
};

const DEFAULT_CONFIG: ContactConfig = {
  contactEndpoint:
    process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ||
    'https://gbzjapigsmkzofjsibib.supabase.co/functions/v1/contact',
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '',
};
const TURNSTILE_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
let turnstileLoad: Promise<TurnstileApi> | null = null;

function recognisedService(value?: string): Service | '' {
  return SERVICES.find((service) => service === value) || '';
}

function emptyValues(service?: string, product?: string): FormValues {
  const legacy =
    product === 'GuadAI'
      ? 'Guad Books'
      : ['Link Nest', 'LinkNest', 'Organizeme'].includes(product || '')
        ? 'OrganizeMe'
        : product;
  const selected = products.find((p) => p.name === legacy);
  const category =
    selected?.id === 'guad-books'
      ? 'Guad Books demonstration'
      : selected
        ? recognisedService(selected.name + ' enquiry')
        : '';
  return {
    name: '',
    email: '',
    company: '',
    product: selected?.name || '',
    service: category || recognisedService(service),
    message:
      selected?.id === 'guad-books'
        ? 'I would like to request a demo of Guad Books.'
        : selected
          ? `I would like to learn more about ${selected.name}.`
          : '',
    consent: false,
    website: '',
  };
}

// Keep one script across page visits; individual forms own and remove their widgets.
function loadTurnstile(): Promise<TurnstileApi> {
  if (turnstileLoad) return turnstileLoad;
  const browser = window as ContactWindow;
  turnstileLoad = new Promise<TurnstileApi>((resolve, reject) => {
    let finished = false;
    let script = document.querySelector<HTMLScriptElement>(`script[src^="${TURNSTILE_URL}"]`);
    const cleanup = () => {
      window.clearTimeout(timeout);
      script?.removeEventListener('load', onLoad);
      script?.removeEventListener('error', onError);
    };
    const fail = () => {
      if (finished) return;
      finished = true;
      cleanup();
      if (script?.dataset.leeqTurnstile === 'true') script.remove();
      reject(new Error('Verification could not load'));
    };
    const onLoad = () => {
      const api = browser.turnstile;
      if (!api) return fail();
      api.ready(() => {
        if (finished) return;
        finished = true;
        cleanup();
        resolve(api);
      });
    };
    const onError = () => fail();
    const timeout = window.setTimeout(fail, 15000);
    if (browser.turnstile) {
      onLoad();
      return;
    }
    if (!script) {
      script = document.createElement('script');
      script.src = `${TURNSTILE_URL}?render=explicit`;
      script.async = true;
      script.defer = true;
      script.dataset.leeqTurnstile = 'true';
      script.addEventListener('load', onLoad, { once: true });
      script.addEventListener('error', onError, { once: true });
      document.head.appendChild(script);
    } else {
      script.addEventListener('load', onLoad, { once: true });
      script.addEventListener('error', onError, { once: true });
    }
  }).catch((error: unknown) => {
    turnstileLoad = null;
    throw error;
  });
  return turnstileLoad;
}

export function ContactForm({ initialService, initialProduct }: ContactFormProps) {
  const id = useId();
  const [values, setValues] = useState<FormValues>(() =>
    emptyValues(initialService, initialProduct),
  );
  const [config, setConfig] = useState<ContactConfig>(DEFAULT_CONFIG);
  const [verified, setVerified] = useState(false);
  const [verificationError, setVerificationError] = useState('');
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<{ api: TurnstileApi; id: string } | null>(null);
  const requestRef = useRef<AbortController | null>(null);
  const submittingRef = useRef(false);
  const mountedRef = useRef(false);
  const configured = Boolean(config.contactEndpoint && config.turnstileSiteKey);

  useEffect(() => {
    mountedRef.current = true;
    const publicConfig = (window as ContactWindow).LEEQ_CONFIG;
    setConfig({
      contactEndpoint:
        process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ||
        publicConfig?.contactEndpoint ||
        DEFAULT_CONFIG.contactEndpoint,
      turnstileSiteKey:
        process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || publicConfig?.turnstileSiteKey || '',
    });
    return () => {
      mountedRef.current = false;
      requestRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (!configured || !containerRef.current) return;
    let disposed = false;
    let widget: { api: TurnstileApi; id: string } | null = null;
    setVerified(false);
    setVerificationError('');
    loadTurnstile()
      .then((api) => {
        if (disposed || !containerRef.current) return;
        const widgetId = api.render(containerRef.current, {
          sitekey: config.turnstileSiteKey,
          theme: 'light',
          size: 'flexible',
          callback: (token) => {
            if (disposed) return;
            setVerified(Boolean(token));
            setVerificationError('');
          },
          'expired-callback': () => {
            if (!disposed) setVerified(false);
          },
          'error-callback': () => {
            if (disposed) return;
            setVerified(false);
            setVerificationError(
              'Verification could not finish. Please try again or chat with us on WhatsApp.',
            );
          },
        });
        widget = { api, id: widgetId };
        widgetRef.current = widget;
      })
      .catch(() => {
        if (disposed) return;
        setVerified(false);
        setVerificationError(
          'Verification could not load. Please refresh this page or chat with us on WhatsApp.',
        );
      });
    return () => {
      disposed = true;
      if (widget) {
        widget.api.remove(widget.id);
        if (widgetRef.current === widget) widgetRef.current = null;
      }
    };
  }, [configured, config.turnstileSiteKey]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submittingRef.current) return;
    const form = event.currentTarget;
    if (!configured) {
      setStatus('The enquiry form is temporarily unavailable. Please chat with us on WhatsApp.');
      return;
    }
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const payload = {
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    };
    const showFieldError = (message: string, field: string) => {
      setStatus(message);
      const element = form.elements.namedItem(field);
      if (element instanceof HTMLElement) element.focus();
    };
    if (payload.name.length < 2 || payload.name.length > 120)
      return showFieldError('Please enter your full name.', 'name');
    if (payload.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email))
      return showFieldError('Please enter a valid email address.', 'email');
    if (!recognisedService(payload.service))
      return showFieldError('Please choose a service, or select Not sure yet.', 'service');
    if (payload.message.length < 20 || payload.message.length > 4000)
      return showFieldError(
        'Please tell us a little more about your project, using 20 to 4,000 characters.',
        'message',
      );
    if (!payload.consent)
      return showFieldError('Please agree to us using your details to respond.', 'consent');
    if (payload.website) {
      setStatus('We could not send this enquiry. Please chat with us on WhatsApp.');
      return;
    }
    const widget = widgetRef.current;
    const token = widget?.api.getResponse(widget.id);
    if (!token) {
      setVerified(false);
      setStatus('Please complete the verification before sending your enquiry.');
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setStatus('Sending your enquiry…');
    const controller = new AbortController();
    requestRef.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(config.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, token }),
        signal: controller.signal,
      });
      if (response.status === 429) {
        setStatus('This enquiry was repeated or sent too often. Please wait before trying again.');
        return;
      }
      if (response.status !== 201) throw new Error('Delivery not confirmed');
      if (!mountedRef.current) return;
      setValues(emptyValues(initialService, initialProduct));
      setStatus('Thank you. Your enquiry has been received. We’ll be in touch.');
    } catch {
      if (mountedRef.current) {
        setStatus(
          'We could not confirm delivery. Your details are still here. Please try again or chat with us on WhatsApp.',
        );
      }
    } finally {
      window.clearTimeout(timeout);
      if (requestRef.current === controller) requestRef.current = null;
      submittingRef.current = false;
      if (mountedRef.current) {
        setIsSubmitting(false);
        setVerified(false);
        if (widget && widgetRef.current === widget) widget.api.reset(widget.id);
      }
    }
  }

  if (!configured) {
    const subject = values.service || 'LeeqTech enquiry';
    return (
      <div className="contact-form email-fallback">
        <p className="eyebrow">{subject}</p>
        <h2>Send us an email</h2>
        <p>
          The online form is currently unavailable. Email us directly and include what you’d like to
          discuss.
        </p>
        <a className="button button-primary" href={mail(subject)}>
          {values.product === 'Guad Books' ? 'Request a demo by email' : 'Open email app'}
        </a>
        <p className="form-note">
          Or write to <a href={mail(subject)}>{company.email}</a>. Please leave out sensitive
          information.
        </p>
      </div>
    );
  }
  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      aria-describedby={`${id}-status`}
      aria-busy={isSubmitting}
    >
      <div className="form-grid">
        <label className="field" htmlFor={`${id}-name`}>
          Full name
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={120}
            value={values.name}
            disabled={isSubmitting}
            onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
            placeholder="Your full name"
          />
        </label>
        <label className="field" htmlFor={`${id}-email`}>
          Email address
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={values.email}
            disabled={isSubmitting}
            onChange={(event) =>
              setValues((current) => ({ ...current, email: event.target.value }))
            }
            placeholder="you@company.com"
          />
        </label>
      </div>
      <label className="field">
        Organisation (optional)
        <input
          name="company"
          autoComplete="organization"
          maxLength={160}
          disabled={isSubmitting}
          value={values.company}
          onChange={(e) => setValues({ ...values, company: e.target.value })}
        />
      </label>
      <label className="field" htmlFor={`${id}-service`}>
        How can we help?
        <select
          id={`${id}-service`}
          name="service"
          required
          value={values.service}
          disabled={isSubmitting}
          onChange={(event) =>
            setValues((current) => {
              const service = recognisedService(event.target.value);
              const product = products.find((p) => service.startsWith(p.name + ' '))?.name;
              return {
                ...current,
                service,
                product: product || current.product,
                message:
                  product &&
                  (!current.message ||
                    current.message === emptyValues(undefined, current.product).message)
                    ? emptyValues(undefined, product).message
                    : current.message,
              };
            })
          }
        >
          <option value="">Choose a topic</option>
          {SERVICES.map((service) => (
            <option key={service} value={service}>
              {service === 'Development' ? 'Web & mobile development' : service}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        Product of interest (optional)
        <select
          name="product"
          disabled={isSubmitting}
          value={values.product}
          onChange={(e) => {
            const next = emptyValues(undefined, e.target.value);
            const old = emptyValues(undefined, values.product);
            setValues({
              ...values,
              product: next.product,
              service:
                values.service === old.service || !values.service ? next.service : values.service,
              message:
                values.message === old.message || !values.message ? next.message : values.message,
            });
          }}
        >
          <option value="">No specific product</option>
          {products.map((p) => (
            <option key={p.id}>{p.name}</option>
          ))}
        </select>
      </label>
      <label className="field" htmlFor={`${id}-message`}>
        Your message
        <textarea
          id={`${id}-message`}
          name="message"
          required
          minLength={20}
          maxLength={4000}
          rows={5}
          value={values.message}
          disabled={isSubmitting}
          onChange={(event) =>
            setValues((current) => ({ ...current, message: event.target.value }))
          }
          placeholder="How can we help?"
          aria-describedby={`${id}-message-note`}
        />
      </label>
      <p className="form-note" id={`${id}-message-note`}>
        Use 20–4,000 characters. Please exclude sensitive records.
      </p>
      <div hidden aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          name="website"
          autoComplete="off"
          tabIndex={-1}
          value={values.website}
          onChange={(event) =>
            setValues((current) => ({ ...current, website: event.target.value }))
          }
        />
      </div>
      <label className="form-consent" htmlFor={`${id}-consent`}>
        <input
          id={`${id}-consent`}
          name="consent"
          type="checkbox"
          required
          checked={values.consent}
          disabled={isSubmitting}
          onChange={(event) =>
            setValues((current) => ({ ...current, consent: event.target.checked }))
          }
        />
        <span>
          I agree to LeeqTech using these details to respond to my enquiry as described in the{' '}
          <Link href="/privacy-policy/">privacy policy</Link>.
        </span>
      </label>
      {configured && <div ref={containerRef} />}
      <p
        className="form-status"
        id={`${id}-status`}
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {verificationError ||
          status ||
          (!verified ? 'Complete the verification to enable sending.' : '')}
      </p>
      <button
        className="button button-primary"
        type="submit"
        disabled={!configured || !verified || isSubmitting}
      >
        {isSubmitting ? 'Sending…' : 'Send enquiry'}
      </button>
      <p className="form-note">
        Prefer email? <a href={mail(values.service)}>{company.email}</a>
      </p>
    </form>
  );
}

export default ContactForm;
