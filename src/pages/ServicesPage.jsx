import { Link } from "react-router-dom";
import { ArrowUpRight, SparkIcon } from "../components/Icons";

const services = [
  ["code", "01", "Custom Software Development", "Purpose-built tools for business processes that off-the-shelf products cannot handle.", ["Process automation", "Internal tools", "Integrations & APIs", "Scalable architecture"]],
  ["nodes", "02", "CRM Development", "A CRM your team can use every day, shaped around your sales and service process.", ["Lead capture", "Pipeline tracking", "Follow-up reminders", "Reports & dashboards"]],
  ["cube", "03", "ERP Development", "Connect departments and keep operational data flowing through one system.", ["Inventory & billing", "Customer & vendor records", "HR modules", "Management reports"]],
  ["code", "04", "Web Application Development", "Secure, fast web platforms for customers, teams and business operations.", ["Customer portals", "Booking systems", "Marketplaces", "Admin panels"]],
  ["nodes", "05", "Mobile App Development", "Android and iOS apps designed to make real tasks feel effortless.", ["Android & iOS", "Booking & ordering", "Notifications", "App store support"]],
  ["cube", "06", "Website Development", "Business websites designed to build trust, load quickly and generate enquiries.", ["Responsive design", "SEO-ready foundations", "Easy content updates", "Campaign landing pages"]],
  ["nodes", "07", "Technology Consulting", "Get help choosing a solution, planning a roadmap and avoiding costly missteps.", ["Solution planning", "Technical roadmaps", "Architecture advice", "Product discovery"]],
  ["code", "08", "Support & Maintenance", "Keep your software healthy after launch with ongoing engineering support.", ["Bug fixes", "Security updates", "Maintenance", "Feature improvements"]],
];

export default function ServicesPage() {
  return (
    <main className="page-content">
      <section className="page-hero">
        <div className="section-kicker">Our services</div>
        <h1>Technology services that <span>move your business forward.</span></h1>
        <p>From a business website to a complete ERP, our team builds software that fits how you work.</p>
      </section>
      <section className="page-grid services-page-grid">
        {services.map(([icon, number, title, text, items]) => (
          <article className="feature-card glass-panel" key={number}>
            <div className="service-top"><span className="service-icon"><SparkIcon type={icon} /></span><span className="service-number">{number}</span></div>
            <h2>{title}</h2><p>{text}</p>
            <ul className="detail-list">{items.map((item) => <li key={item}>{item}</li>)}</ul>
            <Link to="/contact">Discuss a project <ArrowUpRight size={16} /></Link>
          </article>
        ))}
      </section>
      <section className="process-section glass-panel">
        <div><div className="section-kicker">How we work</div><h2>From the first conversation to ongoing support.</h2></div>
        <div className="process-grid process-grid-three">
          {[
            ["Discover", "Understand your business, users and goals."],
            ["Design", "Review the experience before development begins."],
            ["Build", "Work in focused sprints with regular demos."],
            ["Test", "Check quality, performance and security."],
            ["Launch", "Deploy smoothly and hand over with training."],
            ["Support", "Maintain, improve and grow the product."],
          ].map(([title, text], index) => <div key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></div>)}
        </div>
      </section>
      <section className="cta-section glass-panel">
        <div><div className="section-kicker">Have a requirement?</div><h2>Let&apos;s find the right solution.</h2></div>
        <Link className="primary-button" to="/contact">Get a consultation <ArrowUpRight /></Link>
      </section>
    </main>
  );
}
