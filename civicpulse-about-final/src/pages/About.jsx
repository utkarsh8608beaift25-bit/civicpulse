import { Link } from "react-router-dom";
import styles from "./About.module.css";

const features = [
  ["01", "Easy reporting", "Share a civic issue without dealing with a complicated reporting process."],
  ["02", "Stay aware", "See the kinds of problems people are noticing in their communities."],
  ["03", "Make it visible", "Give local issues a place where they can be seen and understood."],
];

const steps = [
  ["01", "Report an issue", "Tell us what is happening and where it needs attention."],
  ["02", "Keep track", "Find your reports later and keep your information organised."],
  ["03", "Stay involved", "Keep an eye on the issues that matter to your community."],
];

const purpose = [
  ["Why we built it", "Local problems are part of everyday life, but reporting them is not always easy. CivicPulse was created to make that first step simpler."],
  ["What we believe", "A better city is not built by one person. It starts when people notice problems, speak up, and take an interest in their community."],
];

function About() {
  return (
    <main className={styles.page}>
      <section className={styles.intro}>
        <div className={styles.introCopy}>
          <p className={styles.eyebrow}>GET TO KNOW CIVICPULSE</p>
          <h1>Better communities begin when someone speaks up.</h1>
          <p className={styles.lead}>
            CivicPulse gives people a simpler way to report local problems, follow what happens next,
            and bring attention to the places they care about.
          </p>
        </div>
        <aside className={styles.introAside} aria-label="CivicPulse purpose">
          <span className={styles.asideMark}>CP</span>
          <p className={styles.asideQuote}>“Small reports. Meaningful change.”</p>
          <span className={styles.asideCaption}>YOUR CITY. YOUR VOICE.</span>
        </aside>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>WHAT CIVICPULSE MAKES POSSIBLE</p>
            <h2>A clearer way to take part.</h2>
          </div>
          <p className={styles.sectionIntro}>A useful civic platform should make it easier to act, easier to stay informed, and easier to feel involved.</p>
        </div>
        <div className={styles.features}>
          {features.map(([number, title, text]) => (
            <article className={styles.feature} key={number}>
              <div className={styles.featureTop}><span>{number}</span><i aria-hidden="true">↗</i></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.processSection}>
        <div className={styles.processHeading}>
          <p className={styles.eyebrow}>HOW IT WORKS</p>
          <h2>Three simple steps.<br /><span>One more involved community.</span></h2>
        </div>
        <div className={styles.steps}>
          {steps.map(([number, title, text]) => (
            <article className={styles.step} key={number}>
              <span className={styles.stepNumber}>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>OUR PURPOSE</p>
            <h2>Built around the places we share.</h2>
          </div>
        </div>
        <div className={styles.purposeGrid}>
          {purpose.map(([title, text], index) => (
            <article className={`${styles.purposeCard} ${index === 1 ? styles.purposeAccent : ""}`} key={title}>
              <span>{index === 0 ? "OUR STARTING POINT" : "OUR BELIEF"}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.cta}>
        <div>
          <p className={styles.ctaEyebrow}>MAKE YOUR VOICE COUNT</p>
          <h2>Noticed something that needs attention?</h2>
          <p>Take the first step and let your community know about it.</p>
        </div>
        <Link className={styles.button} to="/report">Report an issue <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}

export default About;
