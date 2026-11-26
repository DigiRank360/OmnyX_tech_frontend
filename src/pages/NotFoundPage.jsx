import { ArrowUpRight } from "../components/Icons";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="not-found page-content">
      <span>404</span>
      <h1>This page took a wrong turn.</h1>
      <p>The page you are looking for may have moved or no longer exists.</p>
      <div className="hero-actions">
        <Link className="primary-button" to="/">Go to home <ArrowUpRight /></Link>
        <Link className="text-button" to="/contact">Contact us <span className="text-arrow">↗</span></Link>
      </div>
    </main>
  );
}
