import heroImage from "../assets/hero.png";
import { Link } from "react-router-dom";
import { ArrowUpRight, SparkIcon } from "../components/Icons";

const tracks = [
  ["cube", "01", "Custom CRM", "Track leads, customers and follow-ups in one place, built around your sales process."],
  ["nodes", "02", "ERP Systems", "Connect operations, inventory, billing, HR and reports in one system."],
  ["code", "03", "Web Applications", "Fast, secure platforms and portals for your customers and your team."],
  ["nodes", "04", "Mobile Apps", "Android and iOS apps designed for real users and day-to-day work."],
  ["cube", "05", "Business Websites", "Conversion-focused websites designed to load fast and rank well."],
  ["code", "06", "Custom Software", "A purpose-built solution for the problems off-the-shelf tools cannot solve."],
];

const buildSteps = [
  ["01", "Discover", "Understand your business, users and goals."],
  ["02", "Design", "Shape the experience before development begins."],
  ["03", "Build", "Develop the agreed solution in clear, reviewable stages."],
  ["04", "Launch & support", "Test, prepare for launch and plan the next steps."],
];

export default function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" />Custom software · In-house engineering team</div>
          <h1>Software built around your business. <span>Not the other way around.</span></h1>
          <p className="hero-lede">Omnyx Tech designs and builds CRM, ERP, web and mobile applications, custom made for your industry by an experienced in-house engineering team.</p>
          <div className="hero-actions">
            <Link className="primary-button" to="/contact">Start your project <ArrowUpRight /></Link>
            <Link className="text-button" to="/internship">Explore internship program <span className="text-arrow">↗</span></Link>
          </div>
          <div className="hero-assurance">
            <span><i /> Purpose-built for your workflow</span>
            <span><i /> One team, from idea to launch</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Omnyx Tech software solutions">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="visual-glow" />
          <img src={heroImage} alt="Abstract layered digital platform illustration" />
          <div className="hero-system-card glass-panel">
            <span className="system-card-label"><i /> BUILT AROUND YOUR BUSINESS</span>
            <strong>One connected<br />digital foundation.</strong>
            <div className="system-card-tags"><span>CRM</span><span>ERP</span><span>Apps</span></div>
          </div>
          <div className="floating-card floating-card-left glass-panel">
            <div className="mini-icon"><SparkIcon type="nodes" /></div>
            <div><strong>Made for you</strong><span>Custom-built software</span></div>
          </div>
          <div className="floating-card floating-card-right glass-panel">
            <div className="live-icon"><span /></div>
            <div><strong>One partner</strong><span>From discovery to support</span></div>
          </div>
        </div>
      </section>

      <section className="proof-bar glass-panel" id="about" aria-label="How Omnyx Tech works">
        {[
          ["Custom", "Built around your process"],
          ["End to end", "Design through launch"],
          ["In-house", "Multi-skilled team"],
        ].map(([value, label]) => (
          <div className="proof-item" key={label}><strong>{value}</strong><span>{label}</span></div>
        ))}
      </section>

      <section className="services-section" id="services">
        <div className="section-heading">
          <div><div className="section-kicker">What we build</div><h2>One technology partner.<br />Every system your business runs on.</h2></div>
          <p>From a business website to a complete ERP, we build practical software around the way your team works.</p>
        </div>
        <div className="service-grid">
          {tracks.map(([icon, number, title, text]) => (
            <article className="service-card glass-panel" key={number}>
              <div className="service-top"><span className="service-icon"><SparkIcon type={icon} /></span><span className="service-number">{number}</span></div>
              <h3>{title}</h3><p>{text}</p>
              <Link to="/services">Explore service <ArrowUpRight size={16} /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="home-process-section">
        <div className="section-heading">
          <div><div className="section-kicker">A clear path from idea to impact</div><h2>Built with you,<br />step by step.</h2></div>
          <p>Good software starts with understanding the work behind it. Stay close to decisions, progress and the product at every stage.</p>
        </div>
        <div className="home-process-grid">
          {buildSteps.map(([number, title, text]) => (
            <article className="home-process-step" key={number}>
              <span className="home-process-number">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="why-section">
        <div className="section-heading">
          <div><div className="section-kicker">Why Omnyx Tech</div><h2>Built around your business,<br />from first sketch to launch.</h2></div>
          <p>Clear ownership and communication at every stage, with a team focused on the results your software should deliver.</p>
        </div>
        <div className="values-grid">
          {[
            ["01", "Custom, not copy-paste", "Your workflows guide the product, not a generic template."],
            ["02", "A dedicated team", "Developers, designers, testers and project managers work together."],
            ["03", "End-to-end ownership", "Discovery, design, development, testing, launch and support."],
            ["04", "Clear communication", "Regular updates, shared timelines and a clear point of contact."],
          ].map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="industries-strip">
        <div className="section-kicker">Industries we serve</div>
        <h2>Technology that understands your industry.</h2>
        <div className="tag-row">{["Real estate", "Healthcare", "Wellness", "Education", "Automotive", "Staffing & HR", "Retail & D2C"].map((item) => <Link className="industry-tag" to="/industries" key={item}>{item}</Link>)}</div>
        <Link className="text-button" to="/industries">Explore industry solutions <span className="text-arrow">↗</span></Link>
      </section>

      <section className="internship-teaser glass-panel">
        <div><div className="section-kicker">Omnyx Tech Internship</div><h2>Learn how real software is built, by building it.</h2><p>A 6-month program with live projects, mentors, code reviews and a complete GitHub workflow. Graduate with practical experience, not just certificates.</p></div>
        <Link className="primary-button" to="/internship">View internship program <ArrowUpRight /></Link>
      </section>

      <section className="cta-section glass-panel" id="contact">
        <div><div className="section-kicker">Let&apos;s build it</div><h2>Have an idea or a problem to solve?</h2><p>Tell us what you need. We&apos;ll discuss practical next steps with you.</p></div>
        <Link className="primary-button" to="/contact">Book a consultation <ArrowUpRight /></Link>
      </section>
    </main>
  );
}
