import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./MyReports.module.css";

const STORAGE_KEY = "civicpulseReports";
const FILTERS = ["All", "Submitted", "In Progress", "Resolved"];

function readReports() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function statusClass(status = "Submitted") {
  const normalized = status.toLowerCase().replaceAll(" ", "-");
  return styles[normalized] || styles.submitted;
}

function formatDate(report) {
  if (report.createdAt) {
    const date = new Date(report.createdAt);
    if (!Number.isNaN(date.getTime())) {
      return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(date);
    }
  }
  return report.date || "Date unavailable";
}

function MyReports() {
  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    setReports(readReports());
  }, []);

  const counts = useMemo(() => ({
    total: reports.length,
    submitted: reports.filter((report) => (report.status || "Submitted") === "Submitted").length,
    progress: reports.filter((report) => report.status === "In Progress").length,
    resolved: reports.filter((report) => report.status === "Resolved").length,
  }), [reports]);

  const visibleReports = useMemo(() => {
    const term = query.trim().toLowerCase();
    return reports
      .filter((report) => filter === "All" || (report.status || "Submitted") === filter)
      .filter((report) => !term || [report.reportId, report.title, report.category, report.location, report.description].some((value) => String(value || "").toLowerCase().includes(term)))
      .sort((a, b) => {
        const first = new Date(a.createdAt || 0).getTime();
        const second = new Date(b.createdAt || 0).getTime();
        return sort === "oldest" ? first - second : second - first;
      });
  }, [reports, filter, query, sort]);

  function deleteReport(id) {
    const confirmed = window.confirm("Delete this report from this browser? This cannot be undone.");
    if (!confirmed) return;
    const updated = reports.filter((report) => String(report.id) !== String(id));
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setReports(updated);
      if (String(expandedId) === String(id)) setExpandedId(null);
    } catch {
      window.alert("We couldn't update your saved reports. Please try again.");
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>YOUR CIVIC ACTIVITY</span>
          <h1>Every report is a step towards a better neighbourhood.</h1>
          <p>Keep your submissions organised, find a report quickly, and follow its current status.</p>
          <Link to="/report" className={styles.primaryButton}>＋ Report an issue</Link>
        </div>
        <div className={styles.heroAside} aria-label="Your community makes a difference">
          <span className={styles.heroIcon}>⌖</span>
          <strong>{String(counts.total).padStart(2, "0")}</strong>
          <span>reports submitted</span>
          <small>Your activity, all in one place</small>
        </div>
      </section>

      <section className={styles.stats} aria-label="Report summary">
        <article className={styles.statCard}><span className={styles.statIcon}>▤</span><strong>{counts.total}</strong><span>Total reports</span><small>All your submissions</small></article>
        <article className={styles.statCard}><span className={`${styles.statIcon} ${styles.blueIcon}`}>◷</span><strong>{counts.submitted}</strong><span>Submitted</span><small>Waiting for review</small></article>
        <article className={styles.statCard}><span className={`${styles.statIcon} ${styles.amberIcon}`}>↗</span><strong>{counts.progress}</strong><span>In progress</span><small>Being worked on</small></article>
        <article className={styles.statCard}><span className={`${styles.statIcon} ${styles.greenIcon}`}>✓</span><strong>{counts.resolved}</strong><span>Resolved</span><small>Marked as complete</small></article>
      </section>

      <section className={styles.reportSection}>
        <div className={styles.sectionHeading}>
          <div><span className={styles.eyebrow}>REPORT HISTORY</span><h2>Your reports</h2><p>Search and filter the issues you've submitted.</p></div>
          <span className={styles.resultCount}>{visibleReports.length} of {reports.length} shown</span>
        </div>

        <div className={styles.toolbar}>
          <label className={styles.searchBox}><span aria-hidden="true">⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by title, ID, category or location" aria-label="Search reports" />{query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search">×</button>}</label>
          <label className={styles.sortControl}><span>Sort</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label>
        </div>

        <div className={styles.filters} role="group" aria-label="Filter reports by status">
          {FILTERS.map((item) => <button type="button" key={item} className={filter === item ? styles.activeFilter : ""} onClick={() => setFilter(item)}>{item}<span>{item === "All" ? counts.total : item === "Submitted" ? counts.submitted : item === "In Progress" ? counts.progress : counts.resolved}</span></button>)}
        </div>

        {visibleReports.length === 0 ? (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>⌖</div>
            <h3>{reports.length === 0 ? "Your report history starts here." : "No matching reports found."}</h3>
            <p>{reports.length === 0 ? "When you submit a civic issue, you'll be able to find it here." : "Try another search term or choose a different status filter."}</p>
            {reports.length === 0 ? <Link to="/report" className={styles.primaryButton}>Submit your first report</Link> : <button type="button" className={styles.textButton} onClick={() => { setQuery(""); setFilter("All"); }}>Clear filters</button>}
          </div>
        ) : (
          <div className={styles.reportList}>
            {visibleReports.map((report) => {
              const isExpanded = String(expandedId) === String(report.id);
              const status = report.status || "Submitted";
              return (
                <article className={styles.reportCard} key={report.id}>
                  <div className={styles.reportMain}>
                    <div className={styles.categoryMark} aria-hidden="true">{report.category === "Electricity" ? "ϟ" : report.category === "Water" ? "◒" : report.category === "Cleanliness" ? "✳" : report.category === "Street Lights" ? "☼" : "⌖"}</div>
                    <div className={styles.reportInfo}>
                      <div className={styles.reportMeta}><span>{report.category || "General issue"}</span><span>•</span><span>{formatDate(report)}</span></div>
                      <h3>{report.title || `${report.category || "Civic"} issue`}</h3>
                      <p className={styles.location}>⌖ {report.location || "Location not provided"}</p>
                      <span className={styles.reference}>ID: {report.reportId || `CP-${report.id}`}</span>
                    </div>
                    <div className={styles.reportActions}>
                      <span className={`${styles.status} ${statusClass(status)}`}><i />{status}</span>
                      <button type="button" className={styles.detailsButton} onClick={() => setExpandedId(isExpanded ? null : report.id)} aria-expanded={isExpanded}>{isExpanded ? "Hide details" : "View details"}<span>{isExpanded ? "⌃" : "⌄"}</span></button>
                    </div>
                  </div>
                  {isExpanded && <div className={styles.detailsPanel}>
                    <div><span>Description</span><p>{report.description || "No description was saved."}</p></div>
                    <div><span>Priority</span><p>{report.priority || "Not specified"}</p></div>
                    {Array.isArray(report.images) && report.images.length > 0 && <div className={styles.imageStrip}><span>Attached photos</span><div>{report.images.map((image, index) => <img key={`${report.id}-${index}`} src={image.data || image} alt={`Report attachment ${index + 1}`} />)}</div></div>}
                    <button type="button" className={styles.deleteButton} onClick={() => deleteReport(report.id)}>Delete from this device</button>
                  </div>}
                </article>
              );
            })}
          </div>
        )}
        <p className={styles.storageNote}><span>ⓘ</span> These reports are stored in this browser on this device. They are not yet synced with a municipal authority or other users.</p>
      </section>
    </main>
  );
}

export default MyReports;
