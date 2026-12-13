import { Link } from "react-router-dom";
import styles from "./Hero.module.css";

function PinIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>;
}

function Hero({ title, description }) {
  return (
    <section className={styles.hero}>
      <div className={styles.heroPattern} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.copy}>
          <div className={styles.kicker}><span /> YOUR CITY. YOUR VOICE.</div>
          <h1>{title}</h1>
          <p className={styles.description}>{description}</p>
          <div className={styles.actions}>
            <Link className={styles.primaryButton} to="/report">Report a local issue <span aria-hidden="true">↗</span></Link>
            <Link className={styles.secondaryButton} to="/about">Discover CivicPulse</Link>
          </div>
          <div className={styles.trustLine}><span className={styles.avatarStack}><i> C </i><i> P </i><i> + </i></span><span>Small reports. Meaningful change.</span></div>
        </div>

        <div className={styles.visual} aria-label="Illustration of a neighbourhood issue report">
          <div className={styles.sun} />
          <div className={styles.cityCard}>
            <div className={styles.mapTop}><span className={styles.liveDot} /> COMMUNITY MAP <span className={styles.mapMenu}>•••</span></div>
            <div className={styles.mapArt}>
              <div className={styles.roadOne} /><div className={styles.roadTwo} />
              <div className={`${styles.block} ${styles.blockA}`} /><div className={`${styles.block} ${styles.blockB}`} />
              <div className={`${styles.block} ${styles.blockC}`} /><div className={`${styles.block} ${styles.blockD}`} />
              <div className={styles.mapPin}><PinIcon /></div>
              <div className={styles.mapLabel}>Reported nearby</div>
            </div>
            <div className={styles.mapFooter}><span><b>01</b> New community report</span><span className={styles.status}>Received</span></div>
          </div>
          <div className={styles.floatingNote}><span className={styles.noteIcon}>✓</span><span><b>Your voice matters</b><small>Be part of the solution</small></span></div>
          <div className={styles.visualCaption}>Better neighbourhoods are built together.</div>
        </div>
      </div>
      <div className={styles.bottomWave} aria-hidden="true" />
    </section>
  );
}

export default Hero;
