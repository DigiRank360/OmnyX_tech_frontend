import { Link } from "react-router-dom";

const groups = [
  {
    title: "About our services",
    questions: [
      ["What does Omnyx Tech do?", "We design and build custom software: CRM, ERP, web applications, mobile apps and websites for businesses across industries."],
      ["Do you build for my industry?", "We build for real estate, healthcare, wellness, education, automotive, staffing and retail businesses, as well as other industries."],
      ["How do you start a project?", "We begin with a conversation to understand your goals and suggest a suitable solution and next steps."],
      ["How long does a project take?", "It depends on the scope. A business website may take a few weeks, while a CRM or ERP can take a few months. We share a timeline before work begins."],
      ["Will I own the software and code?", "Ownership and intellectual property terms should be agreed in the written proposal or client agreement for each project."],
      ["Do you provide support after launch?", "Yes. Support can include maintenance, updates, security patches and new features."],
      ["How do I get a quote?", "Share your requirement through the contact form and our team can discuss next steps and an estimate."],
    ],
  },
  {
    title: "About the internship",
    questions: [
      ["What is the duration and fee?", "The program is six months and the fee is ₹60,000. Contact the team for current batch and payment details."],
      ["How many students are in a batch?", "The batch size is limited to 15 interns."],
      ["Will I work on live projects?", "From Month 3, interns join a project team on client or product work with mentor supervision."],
      ["Is placement guaranteed?", "No. The program does not guarantee placement. Strong performers may be considered for opportunities with Omnyx Tech."],
      ["Can colleges partner with Omnyx Tech?", "Yes. We partner with colleges through MOUs to offer live-project internships. Contact the team to discuss a partnership."],
    ],
  },
];

export default function FAQPage() {
  return (
    <main className="page-content">
      <section className="page-hero">
        <div className="section-kicker">Help & information</div>
        <h1>Frequently asked <span>questions.</span></h1>
        <p>Answers about our software services, project process and internship program.</p>
      </section>
      {groups.map((group) => (
        <section className="faq-section" key={group.title}>
          <div className="section-kicker">{group.title}</div>
          <div className="faq-list">{group.questions.map(([question, answer]) => <details className="faq-item glass-panel" key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div>
        </section>
      ))}
      <section className="cta-section glass-panel">
        <div><div className="section-kicker">Still have questions?</div><h2>Talk to the Omnyx Tech team.</h2><p>For refurbished laptops, visit Omnyx Global.</p></div>
        <div className="hero-actions"><Link className="primary-button" to="/contact">Contact us</Link><a className="text-button" href="https://omnyxglobal.in" target="_blank" rel="noreferrer">Omnyx Global ↗</a></div>
      </section>
    </main>
  );
}
