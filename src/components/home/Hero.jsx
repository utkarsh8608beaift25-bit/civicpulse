import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Hero.module.css";

const reports = [
  { id: "CP-1042", type: "Roads", title: "Pothole reported", place: "Green Park Avenue", status: "In progress", tone: "amber", x: 24, y: 33 },
  { id: "CP-1038", type: "Cleanliness", title: "Overflowing public bin", place: "Central Market", status: "Received", tone: "green", x: 68, y: 24 },
  { id: "CP-1031", type: "Street lights", title: "Streetlight not working", place: "Lakeview Road", status: "Resolved", tone: "blue", x: 75, y: 72 },
  { id: "CP-1027", type: "Water", title: "Water leakage reported", place: "Parkside Lane", status: "In progress", tone: "amber", x: 35, y: 76 },
];

function PinIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>;
}

function Hero({ title, description }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedId, setSelectedId] = useState(reports[0].id);
  const filters = ["All", "Roads", "Cleanliness", "Street lights", "Water"];
  const visibleReports = useMemo(() => activeFilter === "All" ? reports : reports.filter((item) => item.type === activeFilter), [activeFilter]);
  const selected = reports.find((item) => item.id === selectedId) || visibleReports[0] || reports[0];

  function changeFilter(filter) {
    setActiveFilter(filter);
    const next = filter === "All" ? reports[0] : reports.find((item) => item.type === filter);
    if (next) setSelectedId(next.id);
  }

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
          <div className={styles.trustLine}><span className={styles.avatarStack}><i>C</i><i>P</i><i>+</i></span><span>Small reports. Meaningful change.</span></div>
        </div>

        <div className={styles.visual}>
          <div className={styles.visualGlow} aria-hidden="true" />
          <div className={styles.cityCard}>
            <div className={styles.mapTop}>
              <div><span className={styles.liveDot} /> <span className={styles.mapEyebrow}>CIVICPULSE LIVE PREVIEW</span><strong>Neighbourhood activity</strong></div>
              <span className={styles.mapCount}><b>04</b> reports</span>
            </div>
            <div className={styles.filterRow} aria-label="Filter map reports">
              {filters.map((filter) => <button key={filter} type="button" className={activeFilter === filter ? styles.filterActive : styles.filterButton} onClick={() => changeFilter(filter)}>{filter}</button>)}
            </div>
            <div className={styles.mapArt}>
              <div className={styles.park} /><div className={styles.waterFeature} />
              <div className={`${styles.road} ${styles.roadA}`} /><div className={`${styles.road} ${styles.roadB}`} /><div className={`${styles.road} ${styles.roadC}`} /><div className={`${styles.road} ${styles.roadD}`} />
              <span className={`${styles.placeLabel} ${styles.placeOne}`}>GREEN PARK</span><span className={`${styles.placeLabel} ${styles.placeTwo}`}>CENTRAL MARKET</span><span className={`${styles.placeLabel} ${styles.placeThree}`}>LAKEVIEW</span>
              {visibleReports.map((report) => <button key={report.id} type="button" aria-label={`${report.title}, ${report.place}`} aria-pressed={selectedId === report.id} onClick={() => setSelectedId(report.id)} className={`${styles.marker} ${styles[report.tone]} ${selectedId === report.id ? styles.markerSelected : ""}`} style={{ left: `${report.x}%`, top: `${report.y}%` }}><span /></button>)}
              <div className={styles.mapCompass} aria-hidden="true">N<span>↑</span></div>
              <div className={styles.mapScale}>SCHEMATIC MAP · NOT TO SCALE</div>
            </div>
            <div className={styles.reportPreview} aria-live="polite">
              <div className={styles.reportIcon}><PinIcon /></div>
              <div className={styles.reportText}><span>{selected.id} · {selected.type}</span><strong>{selected.title}</strong><small>{selected.place}</small></div>
              <span className={`${styles.reportStatus} ${styles[`status${selected.tone}`]}`}>{selected.status}</span>
            </div>
            <div className={styles.mapBottom}><span><i /> Select a pin to explore a local report</span><Link to="/explore-map">Open full map <b>↗</b></Link></div>
          </div>
          <div className={styles.floatingNote}><span className={styles.noteIcon}>✓</span><span><b>Community-powered</b><small>Every report can spark change</small></span></div>
          <div className={styles.visualCaption}>See an issue. Pin it. Help solve it.</div>
        </div>
      </div>
      <div className={styles.bottomWave} aria-hidden="true" />
    </section>
  );
}

export default Hero;
