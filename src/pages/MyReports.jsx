import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getUserReports, removeReport } from "../utils/reportStorage";
import styles from "./MyReports.module.css";

function MyReports() {
  const { user } = useAuth();
  const location = useLocation();
  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState("All");
  const [notice, setNotice] = useState(Boolean(location.state?.submitted));

  useEffect(() => {
    setReports(getUserReports(user?.id));
    if (location.state?.submitted) window.history.replaceState({}, document.title);
  }, [user?.id, location.state]);

  const visibleReports = useMemo(() => filter === "All" ? reports : reports.filter((report) => report.status === filter), [filter, reports]);
  const progress = reports.filter((report) => report.status === "In Progress").length;
  const resolved = reports.filter((report) => report.status === "Resolved").length;

  function deleteReport(id) {
    if (!window.confirm("Delete this report from this browser? This cannot be undone.")) return;
    setReports(removeReport(id, user.id));
  }

  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>YOUR CIVICPULSE ACTIVITY</p>
        <h1>Track what you've raised.</h1>
        <p>Follow the civic issues you've reported and keep your submissions organised in one place.</p>
      </div>

      {notice && <div className={styles.successNotice} role="status"><strong>Report submitted successfully.</strong><span>Your report has been saved in this browser.</span><button onClick={() => setNotice(false)} aria-label="Dismiss message">×</button></div>}

      <div className={styles.stats}>
        <div className={styles.stat}><strong>{String(reports.length).padStart(2, "0")}</strong><span>Total Reports</span></div>
        <div className={styles.stat}><strong>{String(progress).padStart(2, "0")}</strong><span>In Progress</span></div>
        <div className={styles.stat}><strong>{String(resolved).padStart(2, "0")}</strong><span>Resolved</span></div>
      </div>

      <div className={styles.activity}>
        <div className={styles.activityHeading}><div><p className={styles.eyebrow}>YOUR ACTIVITY</p><h2>Submitted reports</h2></div><span>{reports.length} total</span></div>
        <div className={styles.filters} aria-label="Filter reports">
          {["All", "Submitted", "In Progress", "Resolved"].map((item) => <button key={item} type="button" className={filter === item ? styles.filterActive : styles.filterButton} onClick={() => setFilter(item)}>{item}</button>)}
        </div>

        {visibleReports.length === 0 ? (
          <div className={styles.empty}><h2>{reports.length ? "No reports in this category." : "Your story starts here."}</h2><p>{reports.length ? "Try another filter to see your submissions." : "When you report a local issue, it will appear here so you can keep track of it."}<br />Your contributions help make neighbourhood issues visible.</p>{!reports.length && <Link className={styles.button} to="/report">Create your first report</Link>}</div>
        ) : (
          <div className={styles.reportList}>
            {visibleReports.map((report) => {
              const statusClass = report.status === "In Progress" ? "progress" : report.status === "Resolved" ? "resolved" : "submitted";
              return <article className={styles.report} key={report.id}>
                <div className={styles.reportTop}><span className={styles.category}>{report.category}</span><span className={`${styles.status} ${styles[statusClass]}`}>{report.status}</span></div>
                <h3>{report.title || `${report.category} issue at ${report.location}`}</h3>
                <p className={styles.reportLocation}>{report.location}</p>
                <p>{report.description}</p>
                {report.image && <img className={styles.reportImage} src={report.image} alt="Evidence attached to this report" />}
                <div className={styles.reportMeta}><span>Ref: {report.reference || "Legacy report"}</span><span>{report.date || new Date(report.createdAt).toLocaleDateString()}</span><span>Priority: {report.priority || "Not set"}</span></div>
                <button className={styles.deleteButton} onClick={() => deleteReport(report.id)}>Delete report</button>
              </article>;
            })}
          </div>
        )}
      </div>

      <div className={styles.cta}><div><h2>Spotted another issue?</h2><p>Help your community by making the problem visible.</p></div><Link className={styles.button} to="/report">Report an issue</Link></div>
    </section>
  );
}

export default MyReports;
