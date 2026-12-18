import type { CSSProperties } from 'react';
import OffscreenSection from '@/components/ui/OffscreenSection';

/** Easily replaceable media source for the hero sphere (future 3D/creative upgrade). */
const HERO_SPHERE_MEDIA = '/images/hero-sphere.jpg';

/** hero: first screen: a one-word greeting whose full stop is a giant round photo (demo: "Hello") (animation: scene:hero) */
export default function Hero() {
  return (
    <OffscreenSection id="hero" data-8b-section="hero" aria-labelledby="hero-title">
      <div className="hero__intro">
        <p className="m-text-5 hero__lead">
          We&apos;re Cliqover, an independent digital agency. We design, build and grow brands, websites and digital products that people love. We&apos;d love to hear what you&apos;re working on.
        </p>
        {" "}
        <a className="m-link hero__link" href="#capabilities">
          <span className="m-link__label">Explore our services</span>
          <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
          </svg>
        </a>
      </div>
      <h1 className="m-text-2 hero__title" id="hero-title" style={{ '--len': "4" } as CSSProperties}>
        <span className="hero__word">
          <span className="hero__mask">
            <span className="hero__glyphs">Cliq</span>
          </span>
        </span>
        <span className="hero__period" aria-hidden="true">
          <span className="hero__stage">
            <span className="hero__orbit">
              <span className="hero__moon" />
            </span>
            <span className="hero__aperture">
              <img className="hero__img" src={HERO_SPHERE_MEDIA} width="1200" height="1200" alt="" fetchPriority="high" />
              <span className="hero__tint" />
            </span>
          </span>
        </span>
      </h1>
    </OffscreenSection>
  );
}
