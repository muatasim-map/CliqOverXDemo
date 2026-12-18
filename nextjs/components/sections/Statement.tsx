const STATEMENT_LINKS = [
  { href: '#capabilities', label: 'Our services' },
  { href: '#work', label: 'Selected work' },
  { href: '#method', label: 'How we work' },
  { href: '#studio', label: 'About us' },
  { href: '#contact', label: 'Start a project' },
];

/** statement: two-line statement of what the studio does, a lead paragraph and an index of links into the page (animation: scene:statement) */
export default function Statement() {
  return (
    <section id="statement" data-8b-section="statement" aria-labelledby="statement-title">
      <h2 className="m-text-3 statement__title" id="statement-title">
        <span className="statement__line">Built to be seen.</span>
        <span className="statement__line">Made to&nbsp;matter<span className="m-dot statement__dot" aria-hidden="true" /></span>
      </h2>
      <div className="statement__body">
        <p className="m-text-5 statement__lead" data-8b-motion="ink" data-8b-split="words">We bring marketing, design and technology together. From building brands and digital products to automating businesses and reaching the right audiences, we make the things people come back&nbsp;to.</p>
        <nav className="statement__index" aria-label="On this page" data-8b-motion="arrive" data-8b-enter="85%">
          <ul data-8b-items=":scope > li">
            {STATEMENT_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a className="m-link" href={href}>
                  <span className="m-link__label">{label}</span>
                  <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
