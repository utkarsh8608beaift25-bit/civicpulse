import styles from "./EmergencySection.module.css";

const services = [
  { title: "All-in-one emergency", number: "112", detail: "Police, fire and medical emergency response", tone: "green" },
  { title: "Ambulance", number: "108", detail: "Emergency medical and ambulance assistance", tone: "blue" },
  { title: "Women helpline", number: "181", detail: "Support and assistance for women in distress", tone: "rose" },
];

function EmergencySection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.banner}>
          <div className={styles.copy}><span className={styles.eyebrow}>IMPORTANT CONTACTS</span><h2>Some situations<br />can't wait.</h2><p>For immediate danger or emergencies, contact the appropriate official service directly. CivicPulse is not an emergency response service.</p></div>
          <div className={styles.emergencyMark} aria-hidden="true"><span>112</span><small>EMERGENCY</small></div>
        </div>
        <div className={styles.services}>{services.map((service) => <article className={styles.service} key={service.number}><div className={`${styles.serviceIcon} ${styles[service.tone]}`} aria-hidden="true">{service.number === "112" ? "!" : service.number === "108" ? "+" : "♡"}</div><div className={styles.serviceInfo}><h3>{service.title}</h3><p>{service.detail}</p></div><a href={`tel:${service.number}`} aria-label={`Call ${service.title} at ${service.number}`}>{service.number}<span>↗</span></a></article>)}</div>
      </div>
    </section>
  );
}
export default EmergencySection;
