import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getReports } from "../utils/reportStorage";
import { addNotification } from "../utils/notificationStorage";
import styles from "./Community.module.css";

const META_KEY = "civicpulseCommunityMeta";
function readMeta() {
  try { return JSON.parse(localStorage.getItem(META_KEY) || "{}") || {}; }
  catch { return {}; }
}
function saveMeta(value) { localStorage.setItem(META_KEY, JSON.stringify(value)); }
function Community() {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [meta, setMeta] = useState(readMeta);
  const [sort, setSort] = useState("recent");
  const [drafts, setDrafts] = useState({});
  const [notice, setNotice] = useState("");
  useEffect(() => {
    const refresh = () => setReports(getReports());
    refresh();
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);
  const ordered = useMemo(() => [...reports].sort((a,b) => sort === "popular"
    ? ((meta[b.id]?.votes?.length || 0) - (meta[a.id]?.votes?.length || 0))
    : new Date(b.createdAt || 0) - new Date(a.createdAt || 0)), [reports, sort, meta]);
  function update(next) { setMeta(next); saveMeta(next); }
  function toggleVote(report) {
    if (!user) { setNotice("Sign in to support a community report."); return; }
    const current = meta[report.id] || { votes: [], comments: [] };
    const votes = current.votes || [];
    const removingVote = votes.includes(user.id);
    update({ ...meta, [report.id]: { ...current, votes: removingVote ? votes.filter(id => id !== user.id) : [...votes, user.id] } });
    if (!removingVote && report.userId && report.userId !== user.id) {
      addNotification(report.userId, { type: "vote", title: "Someone supported your report", message: `Your report “${report.title}” received a new support vote.`, link: "/community" });
    }
    setNotice("");
  }
  function addComment(report) {
    if (!user) { setNotice("Sign in to join the discussion."); return; }
    const text = (drafts[report.id] || "").trim();
    if (!text) return;
    if (text.length > 400) { setNotice("Comments must be 400 characters or fewer."); return; }
    const current = meta[report.id] || { votes: [], comments: [] };
    const comments = [...(current.comments || []), { id: globalThis.crypto?.randomUUID?.() || `comment-${Date.now()}`, userId: user.id, name: user.name, text, createdAt: new Date().toISOString() }];
    update({ ...meta, [report.id]: { ...current, comments } });
    if (report.userId && report.userId !== user.id) {
      addNotification(report.userId, { type: "comment", title: "New comment on your report", message: `${user.name} commented on “${report.title}”.`, link: "/community" });
    }
    setDrafts({ ...drafts, [report.id]: "" }); setNotice("Comment added.");
  }
  return <main className={styles.page}>
    <section className={styles.hero}><div><span className={styles.eyebrow}>CIVICPULSE COMMUNITY</span><h1>Local voices.<br/><em>Shared progress.</em></h1><p>Support issues that matter, exchange helpful context, and keep neighbourhood conversations constructive.</p></div><div className={styles.heroStat}><strong>{reports.length.toString().padStart(2,"0")}</strong><span>Community reports</span><Link to="/report">＋ Raise an issue</Link></div></section>
    <section className={styles.toolbar}><div><span className={styles.kicker}>THE COMMUNITY BOARD</span><h2>Issues people are talking about</h2><p>Vote to show support or add a useful comment.</p></div><label>Sort by<select value={sort} onChange={e=>setSort(e.target.value)}><option value="recent">Most recent</option><option value="popular">Most supported</option></select></label></section>
    {notice && <p className={styles.notice} role="status">{notice}</p>}
    {ordered.length ? <div className={styles.feed}>{ordered.map(report => {
      const data = meta[report.id] || { votes: [], comments: [] };
      const voted = Boolean(user && (data.votes || []).includes(user.id));
      return <article className={styles.card} key={report.id}>
        <div className={styles.cardTop}><span className={styles.category}>{report.category || "Community"}</span><span className={`${styles.status} ${report.status === "Resolved" ? styles.resolved : report.status === "In Progress" ? styles.progress : ""}`}>{report.status || "Submitted"}</span></div>
        <h3>{report.title || `${report.category} issue`}</h3><p className={styles.location}>⌖ {report.location || "Location not specified"}</p><p className={styles.description}>{report.description}</p>
        {report.image && <img className={styles.photo} src={report.image} alt="Community report evidence"/>}
        <div className={styles.cardMeta}><span>Reported by {report.reporterName || "A community member"}</span><span>{report.date || (report.createdAt ? new Date(report.createdAt).toLocaleDateString() : "")}</span><span>{report.priority || "Normal"} priority</span></div>
        <div className={styles.actions}><button className={voted ? styles.voted : styles.vote} onClick={()=>toggleVote(report)} aria-pressed={voted}>{voted ? "✓ Supported" : "↑ Support issue"} <b>{(data.votes || []).length}</b></button><span>{(data.comments || []).length} comments</span></div>
        <div className={styles.comments}>{(data.comments || []).map(comment=><div className={styles.comment} key={comment.id}><strong>{comment.name}</strong><p>{comment.text}</p><small>{new Date(comment.createdAt).toLocaleString()}</small></div>)}
          <form onSubmit={e=>{e.preventDefault();addComment(report);}}><input value={drafts[report.id] || ""} onChange={e=>setDrafts({...drafts,[report.id]:e.target.value})} maxLength={400} placeholder={user ? "Add a constructive comment..." : "Sign in to comment"} aria-label="Write a comment"/><button type="submit" disabled={!user}>Post</button></form>
        </div>
      </article>;
    })}</div> : <div className={styles.empty}><span>◎</span><h2>The community board is ready for its first report.</h2><p>When citizens submit issues, they will appear here for others to support and discuss.</p><Link to="/report">Submit the first report</Link></div>}
    <p className={styles.demoNote}>Demo notice: votes and comments are stored in this browser only. They are not shared with other devices or users.</p>
  </main>;
}
export default Community;
