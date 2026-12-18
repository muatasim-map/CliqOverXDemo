import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

const SOCIALS = [
  { href: 'https://www.linkedin.com/company/cliqover/', label: 'LinkedIn' },
  { href: 'https://www.instagram.com/cliqover/', label: 'Instagram' },
  { href: 'https://youtube.com/@cliqover', label: 'YouTube' },
];

/** contact (S08): Let's talk — Cliqover red contact field, Dubai & global contact details, verified socials, and enquiry form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <h2 className="m-text-3 contact__title" id="contact-title" style={{ '--len': '10' } as CSSProperties}>
        <span className="contact__voice">Let&apos;s talk</span>
        <span className="m-dot" aria-hidden="true" />
      </h2>
      <div className="contact__grid">
        <div className="contact__info">
          <p className="m-text-5 contact__lead">
            Great things start with a conversation. Have a project in mind? Looking to grow your brand, build a digital product or transform your business? We&apos;d love to hear from you.
          </p>

          <dl className="contact__places">
            <div>
              <dt className="m-text-6">General Enquiries</dt>
              <dd className="m-text">
                <a className="m-link-2" href="mailto:info@cliqover.com">
                  info@cliqover.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="m-text-6">Projects &amp; Collaborations</dt>
              <dd className="m-text">
                <a className="m-link-2" href="mailto:cliqover@gmail.com">
                  cliqover@gmail.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="m-text-6">Based in Dubai, UAE</dt>
              <dd className="m-text">Working with businesses worldwide.</dd>
            </div>
          </dl>

          <div className="contact__socials" aria-label="Cliqover social profiles">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                className="m-link-2"
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
