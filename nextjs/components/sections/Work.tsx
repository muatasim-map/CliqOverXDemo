import PortfolioCover from '@/components/ui/PortfolioCover';
import { PORTFOLIO_PROJECTS } from '@/lib/portfolio-projects';

/** work (S04): selected work: seven bespoke living portfolio covers on a horizontal track (animation: scene:work) */
export default function Work() {
  return (
    <section id="work" data-8b-section="work" aria-labelledby="work-title">
      <div className="work__plate" aria-hidden="true" />
      <div className="work__stage">
        <div className="work__head">
          <h2 className="m-text-3" id="work-title">
            Ideas WE made real<span className="m-dot" aria-hidden="true" />
          </h2>
          <p className="m-text-5 work__lead">Different challenges. One creative mindset.</p>
        </div>
        <div className="work__window">
          <ul className="work__track" data-8b-items=":scope > .case" data-8b-fixed="7">
            {PORTFOLIO_PROJECTS.map((project) => (
              <li key={project.id} className="case">
                <a
                  className="case__link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} — ${project.category}`}
                >
                  <div className="case__media">
                    <div className="case__img">
                      <PortfolioCover slug={project.slug} />
                    </div>
                  </div>{" "}
                  <span className="m-badge case__tag">{project.category}</span>{" "}
                  <div className="case__text">
                    <h3 className="m-text-4 case__name">{project.name}</h3>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
