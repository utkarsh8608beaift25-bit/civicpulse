import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPortal } from "react-dom";
import { useAuth } from "../context/AuthContext";
import { getUserReports, removeReport } from "../utils/reportStorage";
import styles from "./MyReports.module.css";

const FILTERS = ["All", "Submitted", "In Progress", "Resolved"];
const STATUS_STEPS = ["Submitted", "In Progress", "Resolved"];

function formatDate(report) {
  const value = report.createdAt || report.date;
  if (!value) return "Date not available";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? report.date || "Date not available" : date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function statusKey(status = "Submitted") {
  if (status === "Resolved") return "resolved";
  if (status === "In Progress" || status === "Under Review") return "progress";
  return "submitted";
}

function MyReports() {
  const { user } = useAuth();
  const location = useLocation();
  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");
  const [selectedReport, setSelectedReport] = useState(null);
  const [notice, setNotice] = useState(Boolean(location.state?.submitted));

  // Keep the page behind the report details completely still while the dialog is open.
  useEffect(() => {
    if (!selectedReport) return undefined;
    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
    };
  }, [selectedReport]);

  useEffect(() => {
    setReports(getUserReports(user?.id));
    if (location.state?.submitted) window.history.replaceState({}, document.title);
  }, [user?.id, location.state]);

  const counts = useMemo(() => ({
    total: reports.length,
    submitted: reports.filter((item) => item.status === "Submitted").length,
    progress: reports.filter((item) => item.status === "In Progress" || item.status === "Under Review").length,
    resolved: reports.filter((item) => item.status === "Resolved").length,
  }), [reports]);

  const visibleReports = useMemo(() => {
    const term = query.trim().toLowerCase();
    const result = reports.filter((report) => {
      const matchesFilter = filter === "All" || report.status === filter;
      const haystack = [report.title, report.category, report.location, report.description, report.reference].filter(Boolean).join(" ").toLowerCase();
      return matchesFilter && (!term || haystack.includes(term));
    });
    return result.sort((a, b) => {
      const aDate = new Date(a.createdAt || 0).getTime();
      const bDate = new Date(b.createdAt || 0).getTime();
      return sort === "oldest" ? aDate - bDate : bDate - aDate;
    });
  }, [reports, filter, query, sort]);

  function deleteReport(id) {
    if (!window.confirm("Delete this report from this browser? This cannot be undone.")) return;
    setReports(removeReport(id, user.id));
    setSelectedReport((current) => current?.id === id ? null : current);
  }

  const progressWidth = counts.total ? Math.round((counts.resolved / counts.total) * 100) : 0;

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <div className={styles.eyebrow}><span className={styles.liveDot} /> PERSONAL ACTIVITY CENTRE</div>
            <h1>Your voice.<br /><em>Your city in progress.</em></h1>
            <p>Every report is a step towards a better neighbourhood. Keep an eye on the issues you've raised and see where things stand.</p>
            <div className={styles.heroActions}>
              <Link to="/report" className={styles.primaryButton}>＋ Report a new issue <span>↗</span></Link>
              <span className={styles.privateNote}><span>▣</span> Your personal report space</span>
            </div>
          </div>
          <div className={styles.heroVisual} aria-label="Your report activity summary">
            <div className={styles.activityCard}>
              <div className={styles.activityCardTop}><span className={styles.activityPulse} /><span>YOUR ACTIVITY</span><b>LIVE</b></div>
              <div className={styles.activityTotal}><strong>{String(counts.total).padStart(2, "0")}</strong><span>reports<br />submitted</span></div>
              <div className={styles.activityDivider} />
              <div className={styles.activityRows}>
                <div><span className={styles.activityDotSubmitted} />Submitted <b>{counts.submitted}</b></div>
                <div><span className={styles.activityDotProgress} />In progress <b>{counts.progress}</b></div>
                <div><span className={styles.activityDotResolved} />Resolved <b>{counts.resolved}</b></div>
              </div>
              <div className={styles.activityFoot}><span>Every report moves your city forward</span><span>↗</span></div>
            </div>
            <div className={styles.activityAccent} aria-hidden="true">✳</div>
          </div>
        </section>

        {notice && <div className={styles.successNotice} role="status"><span className={styles.successIcon}>✓</span><div><strong>Report submitted successfully</strong><span>Your report has been saved in this browser and is now listed below.</span></div><button onClick={() => setNotice(false)} aria-label="Dismiss message">×</button></div>}

        <section className={styles.overview} aria-label="Report summary">
          <div className={styles.sectionIntro}><div><span className={styles.kicker}>AT A GLANCE</span><h2>Your report overview</h2></div><span className={styles.updatedLabel}>LIVE FROM YOUR SAVED REPORTS</span></div>
          <div className={styles.statsGrid}>
            <article className={`${styles.statCard} ${styles.totalCard}`}><div className={styles.statTop}><span>Total reports</span><span className={styles.statIcon}>▤</span></div><strong>{String(counts.total).padStart(2, "0")}</strong><small>All the issues you've raised</small><div className={styles.statAccent} /></article>
            <article className={styles.statCard}><div className={styles.statTop}><span>Submitted</span><span className={`${styles.statIcon} ${styles.blueIcon}`}>↗</span></div><strong>{String(counts.submitted).padStart(2, "0")}</strong><small>Waiting to be reviewed</small><div className={`${styles.statAccent} ${styles.blueAccent}`} /></article>
            <article className={styles.statCard}><div className={styles.statTop}><span>In progress</span><span className={`${styles.statIcon} ${styles.amberIcon}`}>◷</span></div><strong>{String(counts.progress).padStart(2, "0")}</strong><small>Currently being addressed</small><div className={`${styles.statAccent} ${styles.amberAccent}`} /></article>
            <article className={styles.statCard}><div className={styles.statTop}><span>Resolved</span><span className={`${styles.statIcon} ${styles.greenIcon}`}>✓</span></div><strong>{String(counts.resolved).padStart(2, "0")}</strong><small>Marked as completed</small><div className={`${styles.statAccent} ${styles.greenAccent}`} /></article>
          </div>
        </section>

        <section className={styles.workspace}>
          <div className={styles.listColumn}>
            <div className={styles.listHeading}><div><span className={styles.kicker}>YOUR ACTIVITY</span><h2>Reports you've raised</h2><p>Search, filter and open a report to see its details.</p></div><span className={styles.resultCount}>{visibleReports.length} <small>shown</small></span></div>
            <div className={styles.toolbar}>
              <label className={styles.searchBox}><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by issue, location or reference..." aria-label="Search reports" />{query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search">×</button>}</label>
              <label className={styles.sortControl}><span>Sort</span><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort reports"><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label>
            </div>
            <div className={styles.filters} aria-label="Filter reports">
              {FILTERS.map((item) => <button key={item} type="button" className={filter === item ? styles.filterActive : styles.filterButton} onClick={() => setFilter(item)}>{item}<span>{item === "All" ? counts.total : item === "Submitted" ? counts.submitted : item === "In Progress" ? counts.progress : counts.resolved}</span></button>)}
            </div>

            {visibleReports.length === 0 ? (
              <div className={styles.emptyState}>
                <div className={styles.emptyIllustration}><span>⌖</span><i /><b /></div>
                <h3>{reports.length ? "No matching reports" : "Your first report starts here"}</h3>
                <p>{reports.length ? "We couldn't find a report matching those search terms or filters. Try adjusting your search." : "When you spot something your neighbourhood needs fixed, report it here. You'll be able to revisit it anytime."}</p>
                {reports.length ? <button type="button" className={styles.secondaryButton} onClick={() => { setQuery(""); setFilter("All"); }}>Clear filters</button> : <Link to="/report" className={styles.primaryButton}>Create your first report <span>↗</span></Link>}
              </div>
            ) : (
              <div className={styles.reportList}>
                {visibleReports.map((report, index) => {
                  const key = statusKey(report.status);
                  return <article className={styles.reportCard} key={report.id} style={{ "--card-order": index }}>
                    <div className={styles.cardTop}><span className={styles.categoryLabel}>{report.category || "GENERAL ISSUE"}</span><span className={`${styles.statusBadge} ${styles[key]}`}><i />{report.status || "Submitted"}</span></div>
                    <button type="button" className={styles.reportTitleButton} onClick={() => setSelectedReport(report)}><h3>{report.title || `${report.category || "Civic"} issue at ${report.location || "your area"}`}</h3><span aria-hidden="true">↗</span></button>
                    <p className={styles.locationLine}><span>⌖</span>{report.location || "Location not provided"}</p>
                    <p className={styles.description}>{report.description || "No additional description was provided."}</p>
                    {report.image && <div className={styles.attachment}><img src={report.image} alt="Evidence attached to this report" /><span>Photo attached</span></div>}
                    <div className={styles.cardFooter}><div className={styles.reportMeta}><span><b>REF</b> {report.reference || "Legacy report"}</span><span><b>DATE</b> {formatDate(report)}</span></div><div className={styles.cardActions}><button type="button" onClick={() => setSelectedReport(report)}>View details <span>→</span></button><button type="button" className={styles.deleteButton} onClick={() => deleteReport(report.id)} aria-label={`Delete ${report.title || "report"}`}>Delete</button></div></div>
                  </article>;
                })}
              </div>
            )}
          </div>

          <aside className={styles.sideColumn}>
            <div className={styles.progressPanel}><span className={styles.kicker}>YOUR IMPACT</span><h3>Progress snapshot</h3><p>A quick look at the reports you've seen through to resolution.</p><div className={styles.progressRing} style={{ "--progress": `${progressWidth}%` }}><div><strong>{progressWidth}%</strong><span>resolved</span></div></div><div className={styles.progressLegend}><span><i className={styles.legendResolved} />Resolved <b>{counts.resolved}</b></span><span><i className={styles.legendOpen} />Still open <b>{counts.total - counts.resolved}</b></span></div><div className={styles.progressFoot}>Based on your saved report statuses</div></div>
            <div className={styles.storageNote}><span>ⓘ</span><p>Your reports are currently saved in this browser on this device. They won't automatically sync to other devices.</p></div>
          </aside>
        </section>

      </div>

      {selectedReport && createPortal(<div className={styles.modalBackdrop} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedReport(null); }}>
        <section className={styles.detailModal} role="dialog" aria-modal="true" aria-labelledby="detail-title">
          <div className={styles.modalHeader}><div><span className={styles.kicker}>REPORT DETAILS</span><span className={`${styles.statusBadge} ${styles[statusKey(selectedReport.status)]}`}><i />{selectedReport.status || "Submitted"}</span></div><button type="button" onClick={() => setSelectedReport(null)} aria-label="Close details">×</button></div>
          <h2 id="detail-title">{selectedReport.title || `${selectedReport.category || "Civic"} issue at ${selectedReport.location || "your area"}`}</h2>
          <p className={styles.modalLocation}>⌖ {selectedReport.location || "Location not provided"}</p>
          <p className={styles.modalDescription}>{selectedReport.description || "No additional description was provided."}</p>
          {selectedReport.image && <img className={styles.modalImage} src={selectedReport.image} alt="Evidence attached to this report" />}
          <div className={styles.detailFacts}><div><span>REFERENCE</span><strong>{selectedReport.reference || "Legacy report"}</strong></div><div><span>SUBMITTED</span><strong>{formatDate(selectedReport)}</strong></div><div><span>CATEGORY</span><strong>{selectedReport.category || "General"}</strong></div><div><span>PRIORITY</span><strong>{selectedReport.priority || "Not specified"}</strong></div></div>
          <div className={styles.statusTimeline}><span className={styles.kicker}>CURRENT STATUS</span><div className={styles.steps}>{STATUS_STEPS.map((step, index) => { const current = selectedReport.status === "Under Review" ? 1 : Math.max(0, STATUS_STEPS.indexOf(selectedReport.status || "Submitted")); return <div key={step} className={`${styles.step} ${index <= current ? styles.stepReached : ""}`}><span>{index < current ? "✓" : index + 1}</span><small>{step}</small></div>; })}</div><p>This shows the current status recorded for your report. Previous status-change dates are not stored.</p></div>
          <div className={styles.modalActions}><button type="button" className={styles.secondaryButton} onClick={() => setSelectedReport(null)}>Close</button><button type="button" className={styles.modalDelete} onClick={() => deleteReport(selectedReport.id)}>Delete report</button></div>
        </section>
      </div>, document.body)}
    </main>
  );
}

export default MyReports;
