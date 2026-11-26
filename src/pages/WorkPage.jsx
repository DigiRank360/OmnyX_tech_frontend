import { Link } from "react-router-dom";
import { ArrowUpRight } from "../components/Icons";

const projects = [
  {
    name: "Ayuva Pro",
    category: "Brand website",
    domain: "ayuvapro.com",
    url: "https://www.ayuvapro.com",
    style: "ayuva",
    mark: "A",
  },
  {
    name: "ZX Solar Energies",
    category: "Company website",
    domain: "zxsolarenergies.com",
    url: "https://www.zxsolarenergies.com",
    style: "solar",
    mark: "ZX",
  },
  {
    name: "ZX Solar Energies CRM",
    category: "CRM platform",
    domain: "crm.zxsolarenergies.com",
    url: "https://crm.zxsolarenergies.com",
    style: "crm",
    mark: "CRM",
  },
  {
    name: "Eagle Incense Sticks",
    category: "Brand website",
    domain: "eagleincensesticks.com",
    url: "https://www.eagleincensesticks.com",
    style: "eagle",
    mark: "E",
  },
  {
    name: "IADE",
    category: "Client website",
    domain: "iade.in",
    url: "https://www.iade.in",
    style: "iade",
    mark: "IADE",
  },
  {
    name: "OmnyX Global",
    category: "Company website",
    domain: "omnyxglobal.in",
    url: "https://omnyxglobal.in/",
    style: "omnyx",
    mark: "O",
  },
  {
    name: "Bnrgroup",
    category: "Client website",
    domain: "bnrgroup.co.in",
    url: "https://bnrgroup.co.in/",
    style: "bnrgroup",
    mark: "B",
  },
  {
    name: "DigiRank 360",
    category: "Company website",
    domain: "digirank360.com",
    url: "https://digirank360.com/",
    style: "digirank",
    mark: "D",
  },
  {
    name: "Eagle Fabric Hub",
    category: "Client website",
    domain: "eaglefabrichub.com",
    url: "https://eaglefabrichub.com/",
    style: "eaglefabrichub",
    mark: "E",
  },
];

export default function WorkPage() {
  return (
    <main className="page-content work-page">
      <section className="page-hero work-hero">
        <div className="section-kicker">Selected client work</div>
        <h1>
          Real projects. <span>Live on the web.</span>
        </h1>
        <p>
          Websites and digital platforms delivered for real businesses. Explore
          a selection of live projects from our growing portfolio.
        </p>
        <a className="work-hero-link" href="#live-projects">
          Explore live projects <span aria-hidden="true">↓</span>
        </a>
        <div className="work-proof" aria-label="Portfolio highlights">
          <div>
            <strong>
              50<span>+</span>
            </strong>
            <span>live project domains</span>
          </div>
          <div className="work-proof-divider" />
          <div>
            <strong>{projects.length}</strong>
            <span>featured launches</span>
          </div>
          <div className="work-live-indicator">
            <i /> Live client work
          </div>
        </div>
      </section>

      <section className="work-projects-section" id="live-projects">
        <div className="work-section-heading">
          <div>
            <div className="section-kicker">On the web today</div>
            <h2>Selected live projects</h2>
          </div>
          <p>Each project links directly to its live website or platform.</p>
        </div>

        <div className="work-project-grid">
          {projects.map((project, index) => (
            <article
              className={`work-project-card work-project-${project.style}`}
              key={project.url}
            >
              <a
                className="work-project-cover"
                href={project.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit ${project.name} (opens in a new tab)`}
              >
                <span className="work-project-index">
                  PROJECT / 0{index + 1}
                </span>
                <span className="work-project-live">
                  <i /> LIVE
                </span>
                <span className="work-project-art" aria-hidden="true">
                  <span>{project.mark}</span>
                </span>
              </a>
              <div className="work-project-info">
                <div>
                  <span className="work-project-category">
                    {project.category}
                  </span>
                  <h3>{project.name}</h3>
                  <span className="work-project-domain">{project.domain}</span>
                </div>
                <a
                  className="work-project-link"
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit ${project.name} (opens in a new tab)`}
                >
                  <span>Visit live site</span>
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="work-projects-note">
          More live projects will be added to this portfolio.
        </p>
      </section>

      <section className="work-approach glass-panel">
        <div>
          <div className="section-kicker">Our approach</div>
          <h2>Built for the business behind the brief.</h2>
        </div>
        <p>
          From a brand website to a custom business platform, we work closely
          with each client to take their project from idea to launch.
        </p>
      </section>

      <section className="cta-section glass-panel">
        <div>
          <div className="section-kicker">Have a project in mind?</div>
          <h2>Let&apos;s bring your next idea to life.</h2>
        </div>
        <Link className="primary-button" to="/contact">
          Start your project <ArrowUpRight />
        </Link>
      </section>
    </main>
  );
}
