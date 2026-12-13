import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

const quickLinks = [
  ["Home", "/"],
  ["About CivicPulse", "/about"],
  ["My Reports", "/my-reports"],
  ["Contact", "/contact"],
];

const services = [
  ["Report an issue", "/report"],
  ["Track a report", "/my-reports"],
  ["Community updates", "/"],
];

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerMain}>
        <div className={styles.brandColumn}>
          <Link className={styles.brand} to="/" aria-label="CivicPulse home">
            <span className={styles.brandMark} aria-hidden="true">
              <svg viewBox="0 0 32 32"><path d="M16 3.5 27.5 10v12L16 28.5 4.5 22V10L16 3.5Z" /><path d="M8.5 16h5l2.2-5 3.2 10 2.1-5h2.5" /></svg>
            </span>
            <span>Civic<span>Pulse</span></span>
          </Link>
          <p className={styles.tagline}>Small actions. Better neighbourhoods. Stronger communities.</p>
          <p className={styles.mission}>A simpler way for people to raise local concerns and follow the progress towards a better community.</p>
        </div>

        <div className={styles.linkColumn}>
          <h2>Explore</h2>
          {quickLinks.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}
        </div>

        <div className={styles.linkColumn}>
          <h2>Get involved</h2>
          {services.map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}
        </div>

        <div className={styles.contactColumn}>
          <span className={styles.eyebrow}>WE'RE HERE TO HELP</span>
          <h2>Have something to share?</h2>
          <p>Tell us what is happening in your neighbourhood. Every report helps make local issues more visible.</p>
          <a className={styles.email} href="mailto:support@civicpulse.com">support@civicpulse.com</a>
          <a className={styles.emergency} href="tel:112"><span>Emergency assistance</span><strong>112</strong></a>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <span>© {new Date().getFullYear()} CivicPulse. All rights reserved.</span>
        <span className={styles.bottomNote}><i /> Built for people-powered communities.</span>
      </div>
    </footer>
  );
}

export default Footer;
