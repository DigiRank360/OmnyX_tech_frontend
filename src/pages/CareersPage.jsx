import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "../components/Icons";
import { submitForm } from "../utils/api";

const principles = [
  ["01", "Real projects, real impact", "Build software businesses use, not demo apps."],
  ["02", "Learn every day", "Grow through mentoring, code reviews and exposure to different industries."],
  ["03", "Ownership from day one", "Take responsibility with the support you need to deliver."],
  ["04", "A supportive team", "Work across engineering, design, testing and project delivery."],
  ["05", "Modern practices", "Use GitHub workflows, Agile sprints, clean code and thoughtful deployment."],
  ["06", "Room to grow", "Build skills and take on greater responsibility as you deliver."],
];

export default function CareersPage() {
  const [submissionStatus, setSubmissionStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    setSubmissionStatus("submitting");
    setErrorMessage("");

    try {
      await submitForm("submissions/career", values);
      setSubmissionStatus("success");
    } catch (error) {
      setErrorMessage(error.message);
      setSubmissionStatus("error");
    }
  }

  return (
    <main className="page-content careers-page">
      <section className="page-hero careers-hero">
        <div className="section-kicker">Careers at Omnyx Tech</div>
        <h1>Build your career where <span>real software gets built.</span></h1>
        <p>Join a team building CRMs, ERPs, web platforms and mobile apps for real businesses, alongside engineers who share what they know.</p>
        <div className="hero-actions page-hero-actions">
          <a className="primary-button" href="#open-roles">View opportunities <ArrowUpRight /></a>
          <a className="text-button" href="#apply">Send your profile <span className="text-arrow">↗</span></a>
        </div>
      </section>

      <section className="values-section">
        <div className="section-kicker">Why work with us</div>
        <div className="values-grid careers-values">
          {principles.map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="opportunities-section" id="open-roles">
        <div className="section-heading">
          <div><div className="section-kicker">Open roles</div><h2>Find your next opportunity.</h2></div>
          <p>Current openings are shared by our team as they are confirmed. Send your profile if you would like to be considered for future roles.</p>
        </div>
        <article className="role-notice glass-panel">
          <div><span className="career-badge">Connect with our team</span><h3>Interested in building with us?</h3><p>Share your experience, preferred role and portfolio. We&apos;ll keep your details in mind for suitable opportunities.</p></div>
          <a className="primary-button" href="#apply">Send your profile <ArrowUpRight /></a>
        </article>
      </section>

      <section className="process-section glass-panel">
        <div><div className="section-kicker">Our culture</div><h2>Ownership. Clarity. Quality. Learning.</h2><p className="section-intro">We treat every project as our own, communicate plainly, and keep improving how we work. If you enjoy solving real problems with a team that cares, we&apos;d like to hear from you.</p></div>
        <div className="process-grid process-grid-four">
          {[
            ["Apply", "Share a resume, portfolio or GitHub profile."],
            ["Screening", "A conversation about your background and goals."],
            ["Skill round", "A practical task or technical discussion."],
            ["Meet the team", "Talk through the role and how we work."],
          ].map(([title, text], index) => <div key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></div>)}
        </div>
      </section>

      <section className="internship-teaser glass-panel">
        <div><div className="section-kicker">Grow from intern to team member</div><h2>Start with live projects. Grow into your next role.</h2><p>Our six-month internship builds practical experience. Strong performers may be considered for opportunities at Omnyx Tech.</p></div>
        <Link className="primary-button" to="/internship">Explore the internship <ArrowUpRight /></Link>
      </section>

      <section className="faq-section careers-faq">
        <div className="section-kicker">Careers FAQ</div>
        <div className="faq-list">
          <details className="faq-item glass-panel"><summary>Do you hire freshers?<span>+</span></summary><p>Yes, for suitable roles. The six-month internship program is another way for freshers to build practical project experience.</p></details>
          <details className="faq-item glass-panel"><summary>Can I work remotely?<span>+</span></summary><p>Work arrangements depend on the role. Please confirm the current work mode with the team.</p></details>
          <details className="faq-item glass-panel"><summary>What if no role matches my skills?<span>+</span></summary><p>Send your profile anyway. The team may keep strong profiles in mind for future openings.</p></details>
        </div>
      </section>

      <section className="apply-section" id="apply">
        <div className="apply-copy"><div className="section-kicker">Introduce yourself</div><h2>Don&apos;t see the right role? Send your profile.</h2><p>We welcome applications from everyone and make hiring decisions based on skills, attitude and potential.</p><p>Interested in a structured start? Explore our <Link to="/internship">six-month internship program</Link>.</p></div>
        <form className="contact-form glass-panel" onSubmit={handleSubmit} aria-busy={submissionStatus === "submitting"}>
          {submissionStatus === "success" ? (
            <div className="form-success"><span>✓</span><h2>Application received.</h2><p>Thanks for your interest. Your profile has been saved successfully.</p></div>
          ) : (
            <>
              <div className="form-row"><label>Full name<input name="name" required autoComplete="name" placeholder="Your full name" /></label><label>Email<input name="email" type="email" required autoComplete="email" placeholder="you@example.com" /></label></div>
              <div className="form-row"><label>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" /></label><label>Role of interest<input name="role" placeholder="e.g. Frontend Developer" /></label></div>
              <div className="form-row"><label>Total experience<input name="experience" placeholder="e.g. 2 years or Fresher" /></label><label>Current location<input name="location" autoComplete="address-level2" placeholder="City, State" /></label></div>
              <label>Resume upload (PDF)<input name="resume" type="file" accept="application/pdf,.pdf" /><span className="field-hint">Choose a PDF resume from your device.</span></label>
              <label>Resume / portfolio link<input name="portfolio" type="url" placeholder="https://your-portfolio.com" /></label>
              <div className="form-row"><label>Expected salary (optional)<input name="salary" placeholder="e.g. ₹6 LPA" /></label><label>Notice period<input name="notice" placeholder="e.g. 30 days" /></label></div>
              <label>Why would you like to join?<textarea name="message" rows="4" required placeholder="Tell us about your experience and what interests you about Omnyx Tech..." /></label>
              {errorMessage && <p className="form-error" role="alert">{errorMessage}</p>}
              <button className="primary-button" type="submit" disabled={submissionStatus === "submitting"}>
                {submissionStatus === "submitting" ? "Submitting..." : "Submit profile"} <ArrowUpRight />
              </button>
            </>
          )}
        </form>
      </section>
    </main>
  );
}
