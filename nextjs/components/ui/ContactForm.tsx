'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';

const SERVICE_OPTIONS = [
  'Digital Marketing',
  'Digital Development',
  'Creative & Design',
  'AI & Automation',
  'Multiple Services',
  'Other',
];

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

const CLIENT_VALIDATION_MSG = 'Please complete all required fields with a valid email address and project summary (10+ characters).';

/**
 * Cliqover enquiry form. Performs client + server validation, spam checks
 * (honeypot + elapsed render timing), and submits to /api/contact with real delivery confirmation.
 */
export default function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const mountedAtRef = useRef<number>(0);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitState === 'submitting') return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const company = String(data.get('company') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const service = String(data.get('service') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const website = String(data.get('website') ?? '').trim();

    if (!form.checkValidity() || name.length < 2 || message.length < 10) {
      setSubmitState('error');
      setStatusMessage(CLIENT_VALIDATION_MSG);
      form.querySelector<HTMLElement>(':invalid')?.focus();
      return;
    }

    setSubmitState('submitting');
    setStatusMessage('Sending your enquiry...');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          company,
          phone,
          service,
          message,
          website,
          startedAt: mountedAtRef.current || Date.now(),
        }),
      });

      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; message?: string; error?: string };

      if (!response.ok || !result.ok) {
        setSubmitState('error');
        setStatusMessage(
          result.error || 'Unable to send your enquiry right now. Please email info@cliqover.com directly.'
        );
        return;
      }

      setSubmitState('success');
      setStatusMessage(result.message || 'Enquiry sent. Thank you for reaching out.');
      form.reset();
      mountedAtRef.current = Date.now();
    } catch {
      setSubmitState('error');
      setStatusMessage('Connection error while sending. Please try again or email info@cliqover.com.');
    }
  };

  return (
    <form className="contact__form m-surface" noValidate onSubmit={submit} aria-busy={submitState === 'submitting'}>
      {/* Honeypot field for automated bot submissions */}
      <div className="contact__hp" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="contact__pair">
        <label className="m-text-6">
          Full Name
          <input className="m-field" name="name" type="text" autoComplete="name" minLength={2} maxLength={120} required />
        </label>
        <label className="m-text-6">
          Email Address
          <input className="m-field" name="email" type="email" autoComplete="email" maxLength={160} required />
        </label>
      </div>

      <div className="contact__pair">
        <label className="m-text-6">
          Company Name
          <input className="m-field" name="company" type="text" autoComplete="organization" maxLength={140} />
        </label>
        <label className="m-text-6">
          Phone / WhatsApp
          <input className="m-field" name="phone" type="tel" autoComplete="tel" maxLength={48} />
        </label>
      </div>

      <label className="m-text-6">
        What can we help you with?
        <select className="m-field" name="service" defaultValue={SERVICE_OPTIONS[0]}>
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </label>

      <label className="m-text-6">
        Tell us about your project
        <textarea className="m-field" name="message" rows={3} minLength={10} maxLength={4000} required />
      </label>

      <div className="contact__actions">
        <button className="m-btn" type="submit" disabled={submitState === 'submitting'}>
          <span className="m-btn__label">
            {submitState === 'submitting' ? 'Sending...' : 'Send enquiry'}
          </span>
          <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
          </svg>
        </button>
        <p
          className="m-text contact__status"
          data-state={submitState}
          role="status"
          aria-live="polite"
        >
          {statusMessage}
        </p>
      </div>
    </form>
  );
}
