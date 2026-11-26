import { Link } from "react-router-dom";
import { ArrowUpRight } from "../components/Icons";

export default function ThankYouPage() {
  return (
    <main className="not-found page-content thank-you-page">
      <span>THANK YOU</span>
      <h1>Thanks for reaching out.</h1>
      <p>Explore our services or learn more about the work we do.</p>
      <div className="hero-actions">
        <Link className="primary-button" to="/">Back to home <ArrowUpRight /></Link>
        <Link className="text-button" to="/work">View our work <span className="text-arrow">↗</span></Link>
      </div>
    </main>
  );
}
