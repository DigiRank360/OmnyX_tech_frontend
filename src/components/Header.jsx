import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight } from "./Icons";

const links = [
  ["Services", "/services"],
  ["Industries", "/industries"],
  ["Our Work", "/work"],
  ["Internship", "/internship"],
  ["Careers", "/careers"],
  ["About", "/about"],
  ["FAQ", "/faq"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const previousScrollY = useRef(0);
  const accumulatedScroll = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - previousScrollY.current;

      if (currentScrollY <= 80) {
        accumulatedScroll.current = 0;
        setHidden(false);
      } else {
        if (Math.sign(delta) !== Math.sign(accumulatedScroll.current)) {
          accumulatedScroll.current = 0;
        }
        accumulatedScroll.current += delta;

        if (accumulatedScroll.current >= 12) {
          setHidden(true);
          accumulatedScroll.current = 0;
        } else if (accumulatedScroll.current <= -12) {
          setHidden(false);
          accumulatedScroll.current = 0;
        }
      }

      previousScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`nav-wrap w-full px-4 pt-4 sm:px-6 lg:px-10 2xl:px-14${hidden ? " nav-wrap-hidden" : ""}`}>
      <div className="top-bar">
        <div className="top-bar-copy">
          <span>Custom CRM, ERP, web & mobile applications</span>
          <span>Real estate · Healthcare · Education · Retail & more</span>
        </div>
        <div className="top-bar-links flex flex-wrap items-center justify-end gap-x-4 gap-y-1">
          <Link to="/internship">6-month live-project internship ↗</Link>
          <a href="https://omnyxglobal.in" target="_blank" rel="noreferrer">Looking for refurbished laptops? Visit Omnyx Global ↗</a>
        </div>
      </div>
      <nav className="nav glass-panel flex h-16 w-full items-center justify-between gap-4 rounded-2xl px-4 sm:px-6" aria-label="Main navigation">
        <Link className="brand shrink-0" to="/" aria-label="OmnyX home">
          <span className="brand-mark">
            <span />
          </span>
          <span>omnyx<span className="brand-x"> tech</span></span>
        </Link>

        <div className="nav-links hidden items-center lg:flex">
          {links.map(([label, path]) => (
            <NavLink key={path} to={path}>
              {label}
            </NavLink>
          ))}
        </div>

        <Link className="nav-cta hidden shrink-0 md:flex" to="/contact">
          Free consultation
          <ArrowUpRight size={16} />
        </Link>

        <button
          className="menu-button shrink-0"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </nav>

      {open && (
        <div className="mobile-menu glass-panel">
          {links.map(([label, path]) => (
            <NavLink key={path} to={path} onClick={() => setOpen(false)}>
              {label}
            </NavLink>
          ))}
          <NavLink to="/contact" onClick={() => setOpen(false)}>
            Contact us
          </NavLink>
          <a href="https://omnyxglobal.in" target="_blank" rel="noreferrer">Omnyx Global ↗</a>
        </div>
      )}
    </header>
  );
}
