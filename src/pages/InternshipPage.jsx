import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "../components/Icons";
import { submitForm } from "../utils/api";

const roadmap = [
  ["01", "Foundations & workflow", "Set up your environment, learn core programming concepts, Git, GitHub and Agile basics."],
  ["02", "Core development", "Build frontend and backend fundamentals, databases and REST APIs in a mini project."],
  ["03", "Live project begins", "Join a project team, understand requirements, plan sprints and start building."],
  ["04", "Build & review", "Develop features, use code reviews, work with authentication and test your work."],
  ["05", "Production readiness", "Explore security, performance, deployment, documentation and client demos."],
  ["06", "Launch & career", "Prepare a final deployment, handover, portfolio and career materials."],
];

const learning = [
  "Software development lifecycle, from requirement to launch",
  "Git and GitHub: branching, pull requests, code reviews and team workflow",
  "Frontend and backend development",
  "Databases, APIs and authentication",
  "Building CRM, ERP and web applications",
  "Testing, debugging and quality practices",
  "Deployment, hosting and basic CI/CD",
  "Agile teamwork, client communication and documentation",
];

const faqs = [
  ["Do I need prior coding experience?", "Basic knowledge helps. The program starts with foundations and moves toward more advanced topics. Your willingness to learn matters most."],
  ["Is this a paid internship?", "This is a fee-based training and internship program. The fee is ₹60,000 for the six-month program."],
  ["Will I work on live projects?", "From Month 3, interns join a project team on client or product work with mentor supervision."],
  ["What tools will I use?", "The program covers Git, GitHub, modern frameworks, databases and deployment tools. The final stack is shared with each batch."],
  ["Will I receive a certificate?", "Certificate details and completion criteria are shared by the team before enrolment."],
  ["Is placement guaranteed?", "No. The program does not guarantee placement. Strong performers may be considered for opportunities at Omnyx Tech."],
  ["How many students are in a batch?", "The batch size is limited to 15 interns."],
];

export default function InternshipPage() {
  const [submissionStatus, setSubmissionStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setSubmissionStatus("submitting");
    setErrorMessage("");

    try {
      await submitForm("submissions/internship", values);
      setSubmissionStatus("success");
    } catch (error) {
      setErrorMessage(error.message);
      setSubmissionStatus("error");
    }
  }

  return (
    <main className="page-content careers-page">
      <section className="page-hero careers-hero">
        <div className="section-kicker">Omnyx Tech Internship Program</div>
        <h1>Don&apos;t just learn to code. <span>Learn to build software.</span></h1>
        <p>A six-month program where you work on live industry projects, learn the complete development process and get ready for a real tech career.</p>
        <div className="hero-actions page-hero-actions">
          <a className="primary-button" href="#apply">Apply now <ArrowUpRight /></a>
          <a className="text-button" href="#roadmap">View program roadmap <span className="text-arrow">↗</span></a>
        </div>
      </section>

      <section className="career-stats glass-panel" aria-label="Program details">
        <div><strong>6 months</strong><span>Structured program</span></div>
        <div><strong>Live</strong><span>Industry projects</span></div>
        <div><strong>Mentors</strong><span>Working engineers</span></div>
        <div><strong>15 seats</strong><span>Per batch</span></div>
      </section>

      <section className="internship-journey glass-panel">
        <div><div className="section-kicker">Why this program is different</div><h2>Learn how work actually happens.</h2><p className="section-intro">Join a real team, work on real projects, follow real processes and learn what companies expect from a developer on day one.</p></div>
        <div className="journey-grid">
          {[
            ["01", "Live projects", "Build software for real businesses, not dummy assignments."],
            ["02", "GitHub workflow", "Practice branching, pull requests, code reviews and collaboration."],
            ["03", "End-to-end learning", "Experience the process from requirements through deployment."],
            ["04", "Mentorship", "Learn from engineers working on client projects."],
          ].map(([number, title, text]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="learning-section">
        <div className="section-heading">
          <div><div className="section-kicker">Program curriculum</div><h2>What you will learn.</h2></div>
          <p>Build practical foundations across the tools, collaboration and delivery practices used by software teams.</p>
        </div>
        <ul className="learning-grid">{learning.map((item) => <li key={item}><span>✓</span>{item}</li>)}</ul>
      </section>

      <section className="process-section glass-panel" id="roadmap">
        <div><div className="section-kicker">Six-month roadmap</div><h2>A progression from foundations to launch.</h2><p className="section-intro">Topics may be adjusted to the final technology stack and learning track.</p></div>
        <div className="roadmap-grid">
          {roadmap.map(([month, title, text]) => <article key={month}><span>{month}</span><small>MONTH {month.slice(1)}</small><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="program-details">
        <article className="about-card glass-panel"><span>Program details</span><h2>Six months of guided practice.</h2><ul className="detail-list"><li>Duration: 6 months</li><li>Fee: ₹60,000</li><li>Batch size: 15 interns</li><li>Mode and batch dates shared by the team</li></ul></article>
        <article className="about-card glass-panel"><span>Who can apply</span><h2>Curiosity comes first.</h2><p>Final-year and pre-final-year students, fresh graduates, and career switchers with an interest in coding are welcome to apply.</p><p>Screening includes a conversation and an assessment or interview to understand your level and interest.</p></article>
      </section>

      <section className="process-section glass-panel">
        <div><div className="section-kicker">How to join</div><h2>A clear path into the program.</h2></div>
        <div className="process-grid process-grid-four">
          {[["Apply", "Complete the short application form."], ["Screening", "Speak with our team about your interests."], ["Assessment", "Take an assessment or interview to discuss your current level."], ["Enrol", "Confirm your place and prepare for the batch start."]].map(([title, text], index) => <div key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></div>)}
        </div>
      </section>

      <section className="faq-section">
        <div className="section-kicker">Questions about the program</div>
        <div className="faq-list">{faqs.map(([question, answer]) => <details className="faq-item glass-panel" key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="apply-section" id="apply">
        <div className="apply-copy"><div className="section-kicker">Apply for the next batch</div><h2>Your next six months can change your career.</h2><p>Seats are limited to 15 per batch. Share a few details and the team can follow up about the program.</p><p>For college partnerships, <Link to="/contact">contact our team</Link>.</p></div>
        <form className="contact-form glass-panel" onSubmit={handleSubmit} aria-busy={submissionStatus === "submitting"}>
          {submissionStatus === "success" ? (
            <div className="form-success"><span>✓</span><h2>Application received.</h2><p>Thanks for your interest. Your application has been saved successfully.</p></div>
          ) : (
            <>
              <div className="form-row"><label>Full name<input name="name" required autoComplete="name" placeholder="Your full name" /></label><label>Email<input name="email" type="email" required autoComplete="email" placeholder="you@example.com" /></label></div>
              <div className="form-row"><label>Phone / WhatsApp<input name="phone" type="tel" required autoComplete="tel" placeholder="+91 98765 43210" /></label><label>College or company<input name="college" placeholder="Your college or company" /></label></div>
              <div className="form-row"><label>Course and year<input name="course" placeholder="e.g. BCA, final year" /></label><label>Preferred track<input name="track" placeholder="e.g. Full-stack development" /></label></div>
              <label>Why do you want to join?<textarea name="message" rows="4" required placeholder="Tell us what you hope to learn and build..." /></label>
              {errorMessage && <p className="form-error" role="alert">{errorMessage}</p>}
              <button className="primary-button" type="submit" disabled={submissionStatus === "submitting"}>
                {submissionStatus === "submitting" ? "Submitting..." : "Apply for the next batch"} <ArrowUpRight />
              </button>
            </>
          )}
        </form>
      </section>
    </main>
  );
}
