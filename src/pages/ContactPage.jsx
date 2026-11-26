import { useState } from "react";
import { ArrowUpRight } from "../components/Icons";
import { submitForm } from "../utils/api";

export default function ContactPage() {
  const [submissionStatus, setSubmissionStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setSubmissionStatus("submitting");
    setErrorMessage("");

    try {
      await submitForm("submissions/contact", values);
      setSubmissionStatus("success");
    } catch (error) {
      setErrorMessage(error.message);
      setSubmissionStatus("error");
    }
  }

  return (
    <main className="page-content contact-page">
      <section className="contact-layout">
        <div className="contact-copy">
          <div className="section-kicker">Start a conversation</div>
          <h1>Let&apos;s talk about <span>what you want to build.</span></h1>
          <p>Share your requirement and our team will discuss practical next steps with you. No pressure, only clear advice.</p>
          <div className="contact-detail"><span>Looking for a different Omnyx business?</span><a href="https://omnyxglobal.in" target="_blank" rel="noreferrer">Visit Omnyx Global <ArrowUpRight size={17} /></a></div>
        </div>

        <form className="contact-form glass-panel" onSubmit={handleSubmit} aria-busy={submissionStatus === "submitting"}>
          {submissionStatus === "success" ? (
            <div className="form-success"><span>✓</span><h2>Message received.</h2><p>Thanks for reaching out. Your enquiry has been saved successfully.</p></div>
          ) : (
            <>
              <div className="form-row"><label>Name<input name="name" required autoComplete="name" placeholder="Your name" /></label><label>Email<input name="email" type="email" required autoComplete="email" placeholder="you@company.com" /></label></div>
              <div className="form-row"><label>Phone / WhatsApp<input name="phone" type="tel" autoComplete="tel" placeholder="Your number" /></label><label>Company<input name="company" placeholder="Company name" /></label></div>
              <label>I am interested in<select name="interest" defaultValue=""><option value="" disabled>Select a service</option><option>CRM</option><option>ERP</option><option>Web application</option><option>Mobile app</option><option>Custom software</option><option>Internship</option><option>Other</option></select></label>
              <label>Message<textarea name="message" required rows="5" placeholder="Tell us about your idea, goals, or challenge..." /></label>
              {errorMessage && <p className="form-error" role="alert">{errorMessage}</p>}
              <button className="primary-button" type="submit" disabled={submissionStatus === "submitting"}>
                {submissionStatus === "submitting" ? "Sending..." : "Send message"} <ArrowUpRight />
              </button>
            </>
          )}
        </form>
      </section>
    </main>
  );
}
