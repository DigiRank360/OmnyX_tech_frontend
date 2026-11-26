import { Link } from "react-router-dom";
import { ArrowUpRight } from "../components/Icons";

const industries = [
  ["01", "Real Estate", "Lead management, site visit tracking, bookings and payment follow-ups."],
  ["02", "Healthcare", "Appointment booking, patient records, and doctor or clinic management."],
  ["03", "Wellness & Ayurveda", "Consultation apps, treatment plans and product ordering."],
  ["04", "Education", "Student management, admissions CRM and learning portals."],
  ["05", "Automotive", "Workshop and service management, customer history and inventory."],
  ["06", "Staffing & HR", "Candidate tracking, client management, payroll and attendance."],
  ["07", "Retail & D2C", "Order management, inventory and customer loyalty tools."],
];

export default function IndustriesPage() {
  return (
    <main className="page-content">
      <section className="page-hero">
        <div className="section-kicker">Industries</div>
        <h1>Every industry has its own rules. <span>Our software follows them.</span></h1>
        <p>We build around the workflows, people and priorities that make your business unique. If your industry is not listed, that is exactly where custom software matters.</p>
      </section>
      <section className="industry-grid">
        {industries.map(([number, title, text]) => (
          <article className="industry-card glass-panel" key={number}>
            <span className="service-number">{number}</span>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
        <article className="industry-card industry-card-highlight glass-panel">
          <span className="section-kicker">Something different?</span>
          <h2>Your industry belongs here.</h2>
          <p>Tell us what your team needs. We&apos;ll explore a solution that fits your work.</p>
          <Link to="/contact">Discuss your requirement <ArrowUpRight size={16} /></Link>
        </article>
      </section>
      <section className="cta-section glass-panel">
        <div><div className="section-kicker">Industry-specific software</div><h2>Let&apos;s solve the right problem.</h2></div>
        <Link className="primary-button" to="/contact">Talk to our team <ArrowUpRight /></Link>
      </section>
    </main>
  );
}
