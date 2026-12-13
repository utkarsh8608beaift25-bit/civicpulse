import { Link } from "react-router-dom";
import styles from "./HowItWorks.module.css";

const steps = [
  { number: "01", title: "Notice an issue", text: "See something that needs attention in your street or neighbourhood? Start with what you observe." },
  { number: "02", title: "Share the details", text: "Choose a category and describe the concern so it is easier to understand and follow." },
  { number: "03", title: "Stay in the loop", text: "Visit My Reports to keep your submissions organised and check their progress." },
];

function HowItWorks() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.heading}><span className={styles.eyebrow}>HOW IT WORKS</span><h2>Three simple steps<br />to speak up.</h2><p>Getting started should be easy. CivicPulse helps turn a local concern into a clear, trackable report.</p><Link to="/report" className={styles.textLink}>Make your first report <span>↗</span></Link></div>
        <div className={styles.steps}>{steps.map((step, index) => <article className={styles.step} key={step.number}><div className={styles.stepMarker}><span>{step.number}</span>{index !== steps.length - 1 && <i />}</div><div><h3>{step.title}</h3><p>{step.text}</p></div></article>)}</div>
      </div>
    </section>
  );
}
export default HowItWorks;
