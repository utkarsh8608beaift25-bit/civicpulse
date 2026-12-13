import styles from "./CommunityStats.module.css";

const stats = [
  { value: "6", suffix: "+", label: "Everyday issue categories", detail: "From roads to public spaces" },
  { value: "24", suffix: "/7", label: "A community-first mindset", detail: "Your voice is always welcome" },
  { value: "1", suffix: "", label: "Shared goal", detail: "A better place for everyone" },
];

function CommunityStats() {
  return (
    <section className={styles.section} aria-label="CivicPulse at a glance">
      <div className={styles.inner}>
        <div className={styles.intro}><span className={styles.eyebrow}>CIVICPULSE AT A GLANCE</span><h2>Local action adds up.</h2></div>
        <div className={styles.stats}>
          {stats.map((item) => <article className={styles.stat} key={item.label}>
            <strong>{item.value}<span>{item.suffix}</span></strong>
            <div><b>{item.label}</b><small>{item.detail}</small></div>
          </article>)}
        </div>
      </div>
    </section>
  );
}
export default CommunityStats;
