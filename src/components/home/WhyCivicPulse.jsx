import styles from "./WhyCivicPulse.module.css";

const benefits = [
  { number: "01", icon: "◎", title: "Make issues visible", text: "Bring everyday neighbourhood problems into one clear place instead of letting them go unnoticed." },
  { number: "02", icon: "↗", title: "Follow the progress", text: "Keep your submitted concerns organised and make it easier to stay informed about what happens next." },
  { number: "03", icon: "✳", title: "Build change together", text: "When residents speak up together, communities can become more aware, connected and proactive." },
];

function WhyCivicPulse() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.heading}><span className={styles.eyebrow}>WHY CIVICPULSE</span><h2>Less frustration.<br /><em>More forward movement.</em></h2><p>CivicPulse gives citizens a simple starting point to raise local concerns and take part in improving the places they call home.</p></div>
        <div className={styles.cards}>{benefits.map((item) => <article className={styles.card} key={item.number}><div className={styles.cardTop}><span className={styles.icon}>{item.icon}</span><span className={styles.number}>{item.number}</span></div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </div>
    </section>
  );
}
export default WhyCivicPulse;
