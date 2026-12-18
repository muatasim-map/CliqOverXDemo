'use client';

import Link from 'next/link';
import Navigation from '@/components/sections/Navigation';
import FluidCursor from '@/components/ui/FluidCursor';

const REVIEW_COVERS = [
  {
    project: '01. Sehri Finder',
    headline: '5,000 visitors. From scratch.',
    category: 'SEO & GEO',
    options: [
      {
        label: 'Option A · Pre-Dawn Lantern Diorama',
        img: '/images/case-studies/review/sehri-a.jpg',
        note: 'Miniature architectural courtyard at pre-dawn blue hour with emerald-green limestone arches and warm brass fanoos lanterns.',
      },
      {
        label: 'Option B · Golden Crescent Beacon',
        img: '/images/case-studies/review/sehri-b.jpg',
        note: 'Sculptural matte emerald ceramic compass and glowing amber-gold glass crescent on dark slate stone.',
      },
    ],
  },
  {
    project: '02. Salama Radiator',
    headline: '~40% lower CPL.',
    category: 'Google Ads & B2B Acquisition',
    options: [
      {
        label: 'Option A · Precision Fin Monolith',
        img: '/images/case-studies/review/salama-a.jpg',
        note: 'Macro studio product study of brushed aluminum & gunmetal radiator fins with crimson and cool steel rim lights.',
      },
      {
        label: 'Option B · Thermal Airflow Sculpture',
        img: '/images/case-studies/review/salama-b.jpg',
        note: 'Suspended sculptural steel & copper radiator with delicate silver mist ribbons passing through cooling channels.',
      },
    ],
  },
  {
    project: '03. Azmeel Travels',
    headline: 'Turn discovery into demand.',
    category: 'Destination-led Digital Experiences',
    options: [
      {
        label: 'Option A · Cabin Window Horizon',
        img: '/images/case-studies/review/azmeel-a.jpg',
        note: 'Sculpted cream leather and walnut aircraft cabin window framing sunlit amber-gold clouds over a cobalt horizon.',
      },
      {
        label: 'Option B · Golden Hour Runway Portal',
        img: '/images/case-studies/review/azmeel-b.jpg',
        note: 'Minimalist aviation navy & warm travertine coastal archway opening onto sunlit clouds and amber sea horizon.',
      },
    ],
  },
];

const ALL_11_PROMPTS = [
  { id: '01', name: 'Sehri Finder', prompt: '3:4 portrait editorial photograph of a pre-dawn emerald limestone courtyard diorama with brass fanoos lanterns casting golden light, dark lower third, no text.' },
  { id: '02', name: 'Salama Radiator', prompt: '3:4 portrait hyperrealistic macro studio photograph of an aluminum/gunmetal automotive radiator core with crimson & steel rim lighting on obsidian, dark lower third, no text.' },
  { id: '03', name: 'Azmeel Travels', prompt: '3:4 portrait luxury travel photograph through a cream leather and walnut aircraft cabin window onto sunlit amber-gold clouds and cobalt twilight horizon, dark lower third, no text.' },
  { id: '04', name: 'District 1', prompt: '3:4 portrait dramatic athletic night arena photograph blending dark obsidian padel glass, turf texture, and crisp #C5FF41 electric lime floodlight rim reflections, dark lower third, no text.' },
  { id: '05', name: 'PreciSign', prompt: '3:4 portrait minimalist editorial still life of crisp layered architectural vellum sheets transforming into luminous deep-teal (#075C70) optical glass planes on petrol navy (#0E1D2C), dark lower third, no text.' },
  { id: '06', name: 'Glowing Girl Spa', prompt: '3:4 portrait luxury wellness editorial photograph of warm travertine stone, champagne silk ripples, and soft botanical shadows in golden-hour light, shadowed lower third, no text.' },
  { id: '07', name: 'Shopelegancia', prompt: '3:4 portrait high-fashion luxury editorial still life of sculpted obsidian glass, satin ribbon, and warm champagne-gold metallic accents on dark velvet, dark lower third, no text.' },
  { id: '08', name: 'Kinzaad', prompt: '3:4 portrait architectural photography of sleek Dubai glass-and-steel corporate towers piercing morning mist with warm sunlit reflections, deep shadowed lower third, no text.' },
  { id: '09', name: 'Arkan', prompt: '3:4 portrait monumental industrial photography of colossal brushed steel beams and precision petrochemical piping under moody #050A12 twilight with #3CA8E0 cyan rim light, dark lower third, no text.' },
  { id: '10', name: 'Deenflix', prompt: '3:4 portrait cinematic environmental still life of a dark Islamic geometric arcade illuminated by a warm crimson-amber (#E50914) projector beam cutting through atmospheric haze, dark lower third, no text.' },
  { id: '11', name: 'Blind Buy', prompt: '3:4 portrait experimental brutalist art-direction sculpture of matte charcoal monoliths pierced by a bold #FFA63D amber and #FF0000 crimson light plane, dark lower third, no text.' },
];

export default function CampaignLabPage() {
  return (
    <>
      <Navigation />
      <main className="plab">
        <div className="plab__inner">
          <header className="plab__header">
            <span className="plab__eyebrow">S05 Beyond the Click · Phase B Creative Exploration</span>
            <h1 className="plab__title">Campaign Lab — 6 Visual Alternatives</h1>
            <p className="plab__sub">
              Two Nano Banana 3:4 portrait visual directions each for <strong>Sehri Finder</strong>, <strong>Salama Radiator</strong>, and <strong>Azmeel Travels</strong>—composited with HTML/CSS metric typography (never baked into the image). Review and approve your preferred direction to proceed with Phase C (remaining 8 covers).
            </p>
            <div>
              <Link href="/#again" className="plab__link">
                ← Inspect Phase A 11-card draggable Gravity Wheel on homepage
              </Link>
            </div>
          </header>

          {REVIEW_COVERS.map((group) => (
            <section key={group.project} className="plab__section">
              <div className="plab__section-head">
                <h2 className="plab__h2">{group.project}</h2>
                <p className="plab__note">
                  {group.category} · <strong>{group.headline}</strong>
                </p>
              </div>
              <div className="plab__bench-grid">
                {group.options.map((opt) => (
                  <article key={opt.label} className="plab__bench-item">
                    <div className="plab__bench-meta">
                      <span className="plab__badge">{opt.label}</span>
                    </div>
                    <div
                      className="gw__card"
                      style={{ aspectRatio: '3 / 4', maxWidth: '400px', marginInline: 'auto', width: '100%' }}
                    >
                      <div className="gw__art-wrap">
                        <img
                          className="gw__art"
                          src={opt.img}
                          alt={opt.label}
                          style={{ transform: 'none' }}
                        />
                      </div>
                      <div className="gw__meta">
                        <span className="m-badge gw__cat">{group.category}</span>
                        <strong className="gw__metric">{group.headline}</strong>
                        <h3 className="gw__client">{group.project.replace(/^\d+\.\s*/, '')}</h3>
                      </div>
                    </div>
                    <p className="plab__notes">{opt.note}</p>
                  </article>
                ))}
              </div>
            </section>
          ))}

          <section className="plab__section">
            <div className="plab__section-head">
              <h2 className="plab__h2">All 11 Nano Banana Prompt Specifications</h2>
              <p className="plab__note">3:4 portrait · no embedded text/logos · HTML/CSS typography</p>
            </div>
            <div className="plab__refs">
              {ALL_11_PROMPTS.map((item) => (
                <article key={item.id} className="plab__ref-card">
                  <span className="plab__ref-name">
                    {item.id}. {item.name}
                  </span>
                  <p className="plab__ref-takeaway">{item.prompt}</p>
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
