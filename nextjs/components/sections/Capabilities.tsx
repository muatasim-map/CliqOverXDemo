import ServiceMedia, { type ServiceMediaConfig } from '@/components/ui/ServiceMedia';

interface ServiceItem {
  title: string;
  description: string;
  tags: string[];
  media: ServiceMediaConfig;
}

const SERVICES: ServiceItem[] = [
  {
    title: 'Digital Marketing',
    description:
      'Find the right audience, capture their attention and turn it into meaningful business growth.',
    tags: [
      'SEO & GEO',
      'Performance Marketing',
      'Social Media',
      'Paid Advertising',
      'Content Marketing',
      'Email Marketing',
      'B2B Lead Generation',
    ],
    media: {
      kind: 'image',
      src: '/images/services/digital-marketing.jpg',
      alt: 'Illustrative digital marketing growth curve and audience signal graphic',
    },
  },
  {
    title: 'Digital Development',
    description:
      'Websites, applications and custom software. Designed around your business and built from scratch.',
    tags: [
      'Creative Websites',
      'Web Applications',
      'Mobile Apps',
      'Custom Software',
      'E-commerce',
      'CMS',
      'API Integrations',
    ],
    media: {
      kind: 'image',
      src: '/images/services/digital-development.jpg',
      alt: 'Illustrative modular software and web application interface graphic',
    },
  },
  {
    title: 'Creative & Design',
    description:
      'Distinctive brands, thoughtful interfaces and creative experiences that people remember.',
    tags: [
      'Branding',
      'Visual Identity',
      'UI/UX Design',
      'Art Direction',
      'Graphic Design',
      'Motion Design',
      'AI Video',
    ],
    media: {
      kind: 'image',
      src: '/images/services/creative-design.jpg',
      alt: 'Illustrative editorial brand geometry and visual system composition',
    },
  },
  {
    title: 'AI & Automation',
    description:
      'Intelligent systems that connect your business, simplify workflows and make everyday work more efficient.',
    tags: [
      'AI Solutions',
      'AI Agents',
      'Workflow Automation',
      'CRM',
      'Odoo',
      'HubSpot',
      'Zoho',
      'ERP Integrations',
    ],
    media: {
      kind: 'image',
      src: '/images/services/ai-automation.jpg',
      alt: 'Illustrative connected workflow and AI automation pipeline graphic',
    },
  },
];

/** capabilities: services: four cards that stack as you scroll, each with deliverable badges and configurable media (animation: scene:capabilities) */
export default function Capabilities() {
  return (
    <section id="capabilities" data-8b-section="capabilities" aria-labelledby="capabilities-title">
      <div className="capabilities__head">
        <h2 className="m-text-3" id="capabilities-title" data-8b-motion="rise">
          What we do<span className="m-dot" aria-hidden="true" />
        </h2>
        <p className="m-text-5 capabilities__lead">We make the first click count.</p>
      </div>
      <ol className="capabilities__deck" data-8b-items=":scope > .service" data-8b-fixed="4">
        {SERVICES.map((service) => (
          <li key={service.title} className="service m-surface">
            <div className="service__text">
              <h3 className="m-text-4">{service.title}</h3>
              <p className="m-text-5 service__line">{service.description}</p>
              <ul className="service__tags" data-8b-items=":scope > li">
                {service.tags.map((tag) => (
                  <li key={tag} className="m-badge">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
            <ServiceMedia media={service.media} />{" "}
            <span className="service__shade" aria-hidden="true" />
          </li>
        ))}
      </ol>
    </section>
  );
}
