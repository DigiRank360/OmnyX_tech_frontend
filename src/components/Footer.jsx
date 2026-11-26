import { Link } from "react-router-dom";
import { ArrowUpRight } from "./Icons";

export default function Footer() {
  return (
    <footer className="career-footer w-full">
      <div className="footer-orbit" />
      <div className="footer-top grid grid-cols-2 gap-x-6 gap-y-10 px-4 py-10 sm:px-6 md:grid-cols-3 xl:grid-cols-7 lg:px-10 lg:py-14 2xl:px-14">
        <div className="footer-brand col-span-2 md:col-span-1">
          <Link className="brand" to="/" aria-label="OmnyX home">
            <span className="brand-mark"><span /></span>
            <span>omnyx<span className="brand-x"> tech</span></span>
          </Link>
          <p>Software built around your business.<br />Not the other way around.</p>
          <p className="footer-note">We design and build custom CRM, ERP, web and mobile applications around the workflows your business depends on—from discovery and design to launch and support.</p>
        </div>

        <div className="footer-column">
          <span>Services</span>
          <Link to="/services">CRM & ERP</Link>
          <Link to="/services">Web applications</Link>
          <Link to="/services">Mobile apps</Link>
          <Link to="/services">Custom software</Link>
          <Link to="/services">Websites & consulting</Link>
        </div>

        <div className="footer-column">
          <span>Industries</span>
          <Link to="/industries">Real estate</Link>
          <Link to="/industries">Healthcare</Link>
          <Link to="/industries">Wellness & Ayurveda</Link>
          <Link to="/industries">Education</Link>
          <Link to="/industries">Automotive</Link>
          <Link to="/industries">Staffing & HR</Link>
          <Link to="/industries">Retail & D2C</Link>
        </div>

        <div className="footer-column">
          <span>Company</span>
          <Link to="/about">About</Link>
          <Link to="/work">Our Work</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-column">
          <span>Learn & legal</span>
          <Link to="/internship">Internship program</Link>
          <Link to="/careers">Join our team</Link>
          <Link to="/contact">College partnerships</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/privacy-policy">Privacy policy</Link>
          <Link to="/terms">Terms & conditions</Link>
        </div>

        <div className="footer-column footer-contact-column">
          <span>Get in touch</span>
          <p>Have a project, internship or college partnership question? Tell us what you need and we&apos;ll point you to the right next step.</p>
          <Link to="/contact">Contact Omnyx Tech</Link>
          <a href="https://omnyxglobal.in" target="_blank" rel="noreferrer">Refurbished laptops · Omnyx Global ↗</a>
        </div>

        <div className="footer-cta-group col-span-2 md:col-span-3 xl:col-span-1">
          <Link className="footer-cta glass-panel" to="/contact">
            <span>Have a project in mind?</span>
            <strong>Let&apos;s build it</strong>
            <small>CRM · ERP · Web · Mobile</small>
            <ArrowUpRight size={20} />
          </Link>
          <Link className="footer-internship-link" to="/internship">Or start your tech career <ArrowUpRight size={15} /></Link>
        </div>
      </div>
      <div className="footer-bottom flex flex-col items-start gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10 2xl:px-14">
        <span>© {new Date().getFullYear()} Omnyx Tech, a part of Omnyx Global. All rights reserved.</span>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link to="/faq">FAQ</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/services">Services</Link>
          <Link to="/internship">Internship</Link>
          <a href="https://omnyxglobal.in" target="_blank" rel="noreferrer">Omnyx Global ↗</a>
        </div>
      </div>
    </footer>
  );
}
