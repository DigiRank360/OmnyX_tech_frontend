import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const pageMetadata = {
  "/": ["Omnyx Tech | Custom Software, CRM and ERP Development", "Omnyx Tech builds custom CRM, ERP, web and mobile applications for businesses across industries."],
  "/services": ["IT Services: CRM, ERP, Web and Mobile App Development | Omnyx Tech", "Custom CRM, ERP, web application and mobile app development by Omnyx Tech. Built for your industry, delivered end to end."],
  "/industries": ["Industry Software Solutions | Omnyx Tech", "Custom software solutions for real estate, healthcare, education, automotive, retail and more."],
  "/work": ["Our Work: Live Client Projects | Omnyx Tech", "Explore live client websites and digital platforms delivered by Omnyx Tech."],
  "/internship": ["6-Month Software Internship with Live Projects | Omnyx Tech", "Join Omnyx Tech's six-month internship. Work on live projects, learn GitHub and full-stack development."],
  "/careers": ["Careers at Omnyx Tech | Software Jobs and Internships", "Build your career at Omnyx Tech and grow through real software projects and team collaboration."],
  "/about": ["About Omnyx Tech | Software Company and Internship Program", "Learn about Omnyx Tech, our approach to custom software and our values."],
  "/contact": ["Contact Omnyx Tech | Start a Software Project", "Talk to Omnyx Tech about CRM, ERP, web and mobile application development."],
  "/faq": ["FAQ | Omnyx Tech", "Find answers about Omnyx Tech software services, project process and internship program."],
  "/privacy-policy": ["Privacy Policy | Omnyx Tech", "Read the privacy policy draft for the Omnyx Tech website."],
  "/terms": ["Terms and Conditions | Omnyx Tech", "Read the terms and conditions draft for the Omnyx Tech website and internship program."],
  "/thank-you": ["Thank You | Omnyx Tech", "Thanks for reaching out to Omnyx Tech."],
};

export default function Layout() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    const [title, description] = pageMetadata[location.pathname] ?? ["Omnyx Tech", "Custom software built around your business by Omnyx Tech."];
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [location.pathname]);

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="grid-overlay" />
      <Header />
      <div className={isHomePage ? "home-page-frame" : "mx-auto max-w-8xl"}>
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
