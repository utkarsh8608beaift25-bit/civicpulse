import { Link } from "react-router-dom";
import styles from "./IssueCategories.module.css";

const categories = [
  { id: "01", title: "Roads & footpaths", text: "Potholes, damaged roads and unsafe walking paths.", icon: "⌁", tone: "green" },
  { id: "02", title: "Water & drainage", text: "Leaks, water supply concerns and blocked drains.", icon: "◒", tone: "blue" },
  { id: "03", title: "Electricity", text: "Streetlight faults, outages and damaged public fixtures.", icon: "ϟ", tone: "yellow" },
  { id: "04", title: "Cleanliness", text: "Overflowing bins, litter and sanitation concerns.", icon: "✳", tone: "orange" },
  { id: "05", title: "Public spaces", text: "Parks, community areas and shared facilities.", icon: "⌂", tone: "purple" },
  { id: "06", title: "Public safety", text: "Hazards and local safety concerns that need attention.", icon: "♡", tone: "red" },
];

function IssueCategories() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.heading}><div><span className={styles.eyebrow}>WHAT CAN YOU REPORT?</span><h2>Everyday issues.<br /><em>One place to raise them.</em></h2></div><p>From a broken streetlight to a blocked drain, choose the category that best describes what is happening around you.</p></div>
        <div className={styles.grid}>{categories.map((item) => <Link key={item.id} to={`/report?category=${encodeURIComponent(item.title)}`} className={styles.card}><div className={`${styles.icon} ${styles[item.tone]}`} aria-hidden="true">{item.icon}</div><span className={styles.number}>{item.id}</span><h3>{item.title}</h3><p>{item.text}</p><span className={styles.arrow} aria-hidden="true">↗</span></Link>)}</div>
        <div className={styles.bottom}><span>Can't find the right category?</span><Link to="/report">Start a general report <b>↗</b></Link></div>
      </div>
    </section>
  );
}
export default IssueCategories;
