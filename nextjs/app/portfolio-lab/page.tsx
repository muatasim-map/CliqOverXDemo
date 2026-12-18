'use client';

import Link from 'next/link';
import Navigation from '@/components/sections/Navigation';
import FluidCursor from '@/components/ui/FluidCursor';
import PortfolioCover from '@/components/ui/PortfolioCover';
import { PORTFOLIO_PROJECTS } from '@/lib/portfolio-projects';

const REFERENCES = [
  {
    name: 'Cuberto',
    url: 'https://cuberto.com/',
    img: '/images/portfolio-lab/refs/cuberto.png',
    takeaway: 'Isometric 3D product scenes with saturated brand accents, crisp cast shadows, and hover-triggered video previews.',
  },
  {
    name: 'Locomotive',
    url: 'https://locomotive.ca/en/work',
    img: '/images/portfolio-lab/refs/locomotive.png',
    takeaway: 'Inset frameless UI screens suspended over atmospheric, film-grained gradient backdrops with Swiss typographic discipline.',
  },
  {
    name: 'Obys Agency',
    url: 'https://obys.agency/',
    img: '/images/portfolio-lab/refs/obys.png',
    takeaway: 'Editorial contact-sheet framing, sharp contrast polarity, and floating UI compositions without generic laptop mockups.',
  },
  {
    name: 'Unseen Studio',
    url: 'https://unseen.co/',
    img: '/images/portfolio-lab/refs/unseen.png',
    takeaway: 'Environmental art direction with tactile depth, atmospheric lighting, and restrained focal hierarchy.',
  },
  {
    name: 'Koto Studio',
    url: 'https://koto.studio/',
    img: '/images/portfolio-lab/refs/koto.png',
    takeaway: 'Autonomous brand color worlds inside a dark gallery, balancing oversized display presence with clean project metadata.',
  },
  {
    name: 'Apple iPhone',
    url: 'https://www.apple.com/iphone/',
    img: '/images/portfolio-lab/refs/apple-iphone.png',
    takeaway: 'Precision chamfered titanium rim reflections and controlled edge-to-screen contrast against deep obsidian backdrops.',
  },
];

export default function PortfolioLabPage() {
  return (
    <>
      <Navigation />
      <main className="plab">
        <div className="plab__inner">
          <header className="plab__header">
            <span className="plab__eyebrow">S04 Portfolio Art Direction · Complete Exhibition</span>
            <h1 className="plab__title">Portfolio Lab — All 7 Living Covers</h1>
            <p className="plab__sub">
              Approved District 1 Option B benchmark applied across all seven Cliqover projects. Hover any cover to inspect REST → HOVER → EXIT motion and Fluid Cliq <em>View Project</em> integration; click to launch the live site.
            </p>
            <div>
              <Link href="/" className="plab__link">
                ← View integrated S04 exhibition on homepage
              </Link>
            </div>
          </header>

          {/* Section 1: Reference Reconnaissance Visual Board */}
          <section className="plab__section" aria-labelledby="refs-title">
            <div className="plab__section-head">
              <h2 id="refs-title" className="plab__h2">01 — Reference Reconnaissance Board</h2>
              <p className="plab__note">6 benchmark sites inspected live in Chrome</p>
            </div>
            <div className="plab__refs">
              {REFERENCES.map((ref) => (
                <article key={ref.name} className="plab__ref-card">
                  <img className="plab__ref-img" src={ref.img} alt={`${ref.name} reference capture`} loading="lazy" />
                  <div className="plab__bench-meta">
                    <span className="plab__ref-name">{ref.name}</span>
                    <a className="plab__link" href={ref.url} target="_blank" rel="noopener noreferrer">
                      Visit ↗
                    </a>
                  </div>
                  <p className="plab__ref-takeaway">{ref.takeaway}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Section 2: All 7 Completed Living Covers */}
          <section className="plab__section" aria-labelledby="covers-title">
            <div className="plab__section-head">
              <h2 id="covers-title" className="plab__h2">02 — Seven Bespoke Living Covers (P01–P07)</h2>
              <p className="plab__note">16:10.5 ONDA card ratio · Hover for living motion · Click to open live site</p>
            </div>

            <div className="plab__bench-grid">
              {PORTFOLIO_PROJECTS.map((project) => (
                <article key={project.id} className="plab__bench-item">
                  <div className="plab__bench-meta">
                    <span className="plab__badge">
                      {project.id} · {project.name}
                    </span>
                    <a
                      className="plab__link"
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.category} ↗
                    </a>
                  </div>

                  <a
                    className="plab__cover-wrap"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="view-project"
                  >
                    <PortfolioCover slug={project.slug} />
                  </a>

                  <p className="plab__notes">{project.directionNote}</p>

                  <div className="plab__sources">
                    {project.sources.map((src) => (
                      <img key={src.src} src={src.src} alt={src.alt} loading="lazy" />
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
      <FluidCursor />
    </>
  );
}
