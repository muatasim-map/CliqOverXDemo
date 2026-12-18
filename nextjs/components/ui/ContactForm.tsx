'use client';

import { useState, type FormEvent } from 'react';

const SERVICE_OPTIONS = [
  'Digital Marketing',
  'Digital Development',
  'Creative & Design',
  'AI & Automation',
  'Multiple Services',
  'Other',
];

const ERROR_MSG = 'Please complete all required fields with a valid email address.';
const MAILTO_NOTE = 'No backend is connected yet — opening your email client to send directly to info@cliqover.com.';

/**
 * Cliqover enquiry form. Validates inputs natively; when no backend endpoint is
 * connected, opens a pre-filled mailto draft rather than simulating a sent submission.
 */
export default function ContactForm() {
  const [status, setStatus] = useState('');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      setStatus(ERROR_MSG);
      form.querySelector<HTMLElement>(':invalid')?.focus();
      return;
    }

    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const company = String(data.get('company') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const service = String(data.get('service') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();

    const subject = encodeURIComponent(`New Enquiry: ${service} — ${name}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        company ? `Company: ${company}` : null,
        phone ? `Phone / WhatsApp: ${phone}` : null,
        `Service: ${service}`,
        '',
        message,
      ]
        .filter((line): line is string => line !== null)
        .join('\n')
    );

    setStatus(MAILTO_NOTE);
    window.location.href = `mailto:info@cliqover.com?subject=${subject}&body=${body}`;
  };

  return (
    <form className="contact__form m-surface" noValidate onSubmit={submit}>
      <div className="contact__pair">
        <label className="m-text-6">
          Full Name
          <input className="m-field" name="name" type="text" autoComplete="name" required />
        </label>
        <label className="m-text-6">
          Email Address
          <input className="m-field" name="email" type="email" autoComplete="email" required />
        </label>
      </div>

      <div className="contact__pair">
        <label className="m-text-6">
          Company Name
          <input className="m-field" name="company" type="text" autoComplete="organization" />
        </label>
        <label className="m-text-6">
          Phone / WhatsApp
          <input className="m-field" name="phone" type="tel" autoComplete="tel" />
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
        <textarea className="m-field" name="message" rows={3} required />
      </label>

      <div className="contact__actions">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Send enquiry</span>
          <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
          </svg>
        </button>
        <p className="m-text contact__status" role="status" aria-live="polite">
          {status}
        </p>
      </div>
    </form>
  );
}
