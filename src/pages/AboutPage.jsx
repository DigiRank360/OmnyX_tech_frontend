import { Link } from "react-router-dom";
import { ArrowUpRight } from "../components/Icons";

const values = [
  ["01", "Ownership", "We treat your project as our own."],
  ["02", "Clarity", "Plain communication and honest timelines."],
  ["03", "Quality", "Thoughtful engineering, tested features and no shortcuts."],
  ["04", "Learning", "We keep growing and help others grow."],
];

export default function AboutPage() {
  return (
    <main className="page-content">
      <section className="page-hero about-hero">
        <div className="section-kicker">About Omnyx Tech</div>
        <h1>Engineers who care about <span>the business behind the code.</span></h1>
        <p>Omnyx started with a simple promise: dependable products at fair prices, backed by honest work. Omnyx Tech carries that promise into software, building tools for businesses that need something made to fit.</p>
      </section>
      <section className="about-grid">
        <article className="about-card glass-panel"><span>Our story</span><h2>Software that fits the way you work.</h2><p>We saw businesses struggling with tools that did not fit their needs. Omnyx Tech brings together developers, designers, testers and project managers to create CRM, ERP, web and mobile applications across industries.</p></article>
        <article className="about-card glass-panel"><span>Our mission</span><h2>Technology that helps people grow.</h2><p>Help businesses grow through reliable, custom-built technology, and train the next generation of developers on real work.</p></article>
      </section>
      <section className="values-section">
        <div className="section-kicker">What guides us</div>
        <div className="values-grid">{values.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section className="cta-section glass-panel">
        <div><div className="section-kicker">Work with us</div><h2>Let&apos;s make something useful.</h2></div>
        <div className="hero-actions"><Link className="primary-button" to="/contact">Start a conversation <ArrowUpRight /></Link><Link className="text-button" to="/internship">Join the internship <span className="text-arrow">↗</span></Link></div>
      </section>
    </main>
  );
}
