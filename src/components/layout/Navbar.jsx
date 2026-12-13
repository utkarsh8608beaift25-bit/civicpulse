import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";

const links = [
  { label: "Home", to: "/", end: true },
  { label: "About", to: "/about" },
  { label: "My Reports", to: "/my-reports" },
  { label: "Contact", to: "/contact" },
];

function MenuIcon({ open }) {
  return open ? (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <nav className={styles.navbar} aria-label="Main navigation">
        <Link className={styles.brand} to="/" aria-label="CivicPulse home">
          <span className={styles.brandMark} aria-hidden="true">
            <svg viewBox="0 0 32 32"><path d="M16 3.5 27.5 10v12L16 28.5 4.5 22V10L16 3.5Z" /><path d="M8.5 16h5l2.2-5 3.2 10 2.1-5h2.5" /></svg>
          </span>
          <span className={styles.brandText}>Civic<span>Pulse</span><small>Better streets. Stronger communities.</small></span>
        </Link>

        <div className={`${styles.navContent} ${menuOpen ? styles.open : ""}`}>
          <ul className={styles.navLinks}>
            {links.map(({ label, to, end }) => (
              <li key={to}>
                <NavLink to={to} end={end} className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ""}`}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link className={styles.reportButton} to="/report">
            <span>Report an issue</span>
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5" /></svg>
          </Link>
        </div>

        <button
          type="button"
          className={styles.menuButton}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="civicpulse-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <MenuIcon open={menuOpen} />
        </button>
      </nav>
      <div id="civicpulse-navigation" className={styles.mobileMenuAnchor} />
    </header>
  );
}

export default Navbar;
