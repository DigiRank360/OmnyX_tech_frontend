const privacySections = [
  ["1. Who we are", "Omnyx Tech, a part of Omnyx Global, operates this website. In this policy, “we”, “us” and “our” refer to Omnyx Tech."],
  ["2. Information we collect", "We may collect details you provide through forms, such as your name, email, phone number, company, college, resume and message. Technical data may include device, browser, IP address and pages visited."],
  ["3. How we use it", "We use information to respond to enquiries, process internship and job applications, provide and improve our services, send requested updates and help keep the website secure."],
  ["4. Sharing", "We do not sell personal data. We may share information with trusted service providers that help us operate the website, communications or analytics, or where the law requires."],
  ["5. Cookies and analytics", "This section must be updated to reflect the cookies and analytics tools actually used on the published website. You can control cookies through your browser settings."],
  ["6. Data security and retention", "We use reasonable safeguards to protect information and keep it only for as long as needed for the purpose it was collected or as required by law."],
  ["7. Your rights", "You may request access, correction or deletion of personal data, subject to applicable law, including the Digital Personal Data Protection Act, 2023."],
  ["8. Children", "Our services are not directed at children under 18. Internship applicants under 18 must apply with guardian consent."],
  ["9. Changes", "We may update this policy and will post the latest version on this page."],
  ["10. Contact", "For privacy questions, use the contact form on this website. Add the confirmed privacy contact details before publishing."],
];

const termsSections = [
  ["1. Acceptance", "By using this website, you agree to these terms."],
  ["2. Our services", "Descriptions on this website are for general information. Project scope, timelines, pricing and deliverables are defined in a written proposal or agreement with each client."],
  ["3. Intellectual property", "Website content, design and branding belong to Omnyx Tech and may not be copied without permission. Ownership of delivered software is governed by the client agreement."],
  ["4. Internship program terms", "The program is a six-month training and internship program with a fee of ₹60,000. Seats are limited to 15 per batch and confirmed as per the enrolment process. Refund, cancellation, attendance, conduct and confidentiality policies must be provided to participants before enrolment. Certificates are issued on successful completion according to program criteria. Completion does not guarantee employment."],
  ["5. User conduct", "You agree not to misuse the website, attempt unauthorized access, or submit false or harmful information."],
  ["6. Limitation of liability", "We make reasonable efforts to keep information accurate, but do not guarantee that the website is free from errors or interruptions. To the extent permitted by law, we are not liable for indirect or consequential losses."],
  ["7. Third-party links", "This website may link to other sites, including Omnyx Global. We are not responsible for the content of external sites."],
  ["8. Governing law", "These terms are governed by the laws of India. Confirm the applicable city and state jurisdiction before publication."],
  ["9. Contact", "For questions about these terms, use the contact form on this website. Add confirmed contact details before publishing."],
];

export default function LegalPage({ type }) {
  const isPrivacy = type === "privacy";
  const title = isPrivacy ? "Privacy Policy" : "Terms & Conditions";
  const sections = isPrivacy ? privacySections : termsSections;

  return (
    <main className="page-content legal-page">
      <section className="page-hero">
        <div className="section-kicker">Omnyx Tech · Legal</div>
        <h1>{title}.</h1>
        <p>Last updated: [Add publication date]</p>
      </section>
      <div className="legal-notice glass-panel"><strong>Draft for review.</strong> This page is a website-copy draft. Have it reviewed by a legal professional and replace remaining publication details before launch.</div>
      <section className="legal-content">{sections.map(([heading, text]) => <article key={heading}><h2>{heading}</h2><p>{text}</p></article>)}</section>
    </main>
  );
}
