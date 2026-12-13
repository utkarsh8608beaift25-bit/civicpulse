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
function initials(name = "Neighbour") {
  return String(name).trim().split(/\s+/).slice(0, 2).map(part => part[0]?.toUpperCase() || "").join("") || "N";
}
function timeAgo(value) {
  if (!value) return "Recently";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently";
  const minutes = Math.max(0, Math.floor((Date.now() - date.getTime()) / 60000));
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`;
  if (minutes < 10080) return `${Math.floor(minutes / 1440)}d ago`;
  return date.toLocaleDateString();
}

function Community() {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [meta, setMeta] = useState(readMeta);
  const [sort, setSort] = useState("recent");
  const [category, setCategory] = useState("All topics");
  const [search, setSearch] = useState("");
  const [drafts, setDrafts] = useState({});
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const refresh = () => setReports(getReports());
    refresh();
    const onStorage = event => {
      if (!event.key || event.key === "civicpulseReports" || event.key === META_KEY) {
        refresh(); setMeta(readMeta());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const categories = useMemo(() => ["All topics", ...new Set(reports.map(r => r.category).filter(Boolean))], [reports]);
  const totalComments = Object.values(meta).reduce((sum, item) => sum + (item.comments?.length || 0), 0);
  const ordered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return [...reports]
      .filter(report => category === "All topics" || report.category === category)
      .filter(report => !term || [report.title, report.category, report.location, report.description, report.reporterName].some(value => String(value || "").toLowerCase().includes(term)))
      .sort((a, b) => sort === "popular"
        ? ((meta[b.id]?.comments?.length || 0) + (meta[b.id]?.votes?.length || 0)) - ((meta[a.id]?.comments?.length || 0) + (meta[a.id]?.votes?.length || 0))
        : new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  }, [reports, sort, meta, search, category]);

  function update(next) { setMeta(next); saveMeta(next); }
  function toggleVote(report) {
    if (!user) { setNotice("Sign in to support a neighbour's issue."); return; }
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
    if (!user) { setNotice("Sign in to join this conversation."); return; }
    const text = (drafts[report.id] || "").trim();
    if (!text) return;
    if (text.length > 400) { setNotice("Keep comments under 400 characters."); return; }
    const current = meta[report.id] || { votes: [], comments: [] };
    const comments = [...(current.comments || []), { id: globalThis.crypto?.randomUUID?.() || `comment-${Date.now()}`, userId: user.id, name: user.name, text, createdAt: new Date().toISOString() }];
    update({ ...meta, [report.id]: { ...current, comments } });
    if (report.userId && report.userId !== user.id) {
      addNotification(report.userId, { type: "comment", title: "New comment on your report", message: `${user.name} commented on “${report.title}”.`, link: "/community" });
    }
    setDrafts({ ...drafts, [report.id]: "" }); setNotice("Comment posted to the discussion.");
  }

  return <main className={styles.page}>
    <header className={styles.pageHeader}>
      <div><span className={styles.overline}>CIVICPULSE / NEIGHBOURHOOD FORUM</span><h1>Let's talk <em>about our streets.</em></h1><p>Real people, local issues, and conversations that can lead to change.</p></div>
      <Link to="/report" className={styles.startButton}>＋ Start a discussion</Link>
    </header>

    <div className={styles.forumLayout}>
      <aside className={styles.sidebar}>
        <section className={styles.sidePanel}>
          <span className={styles.sideLabel}>YOUR COMMUNITY</span>
          <div className={styles.communityMark}>CP</div>
          <h2>Rajpura Neighbourhood</h2>
          <p>A shared space to listen, discuss and make local concerns visible.</p>
          <div className={styles.sideMetrics}><div><strong>{reports.length}</strong><span>Topics</span></div><div><strong>{totalComments}</strong><span>Comments</span></div></div>
        </section>
        <section className={styles.topicPanel}>
          <span className={styles.sideLabel}>BROWSE TOPICS</span>
          <div className={styles.topicList}>{categories.map(item => <button key={item} className={category === item ? styles.topicActive : ""} onClick={() => setCategory(item)}><span>{item === "All topics" ? "◉" : "#"}</span>{item}<small>{item === "All topics" ? reports.length : reports.filter(r => r.category === item).length}</small></button>)}</div>
        </section>
        <section className={styles.guidelines}><span>✳</span><h3>Keep it neighbourly</h3><p>Be respectful, share useful details, and focus on solutions. Every comment should help move the conversation forward.</p></section>
      </aside>

      <section className={styles.discussionArea}>
        <div className={styles.feedTop}><div><span className={styles.feedEyebrow}>THE CONVERSATION</span><h2>Neighbourhood discussions <span>{ordered.length}</span></h2></div><label className={styles.sortControl}>Sort <select value={sort} onChange={e => setSort(e.target.value)}><option value="recent">Latest activity</option><option value="popular">Most discussed</option></select></label></div>
        <label className={styles.searchBox}><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search conversations, streets or topics..." aria-label="Search discussions" />{search && <button type="button" onClick={() => setSearch("")} aria-label="Clear search">×</button>}</label>
        <div className={styles.mobileTopics}>{categories.map(item => <button key={item} className={category === item ? styles.topicActive : ""} onClick={() => setCategory(item)}>{item}</button>)}</div>
        {notice && <p className={styles.notice} role="status">{notice}</p>}

        {ordered.length ? <div className={styles.threadList}>{ordered.map(report => {
          const data = meta[report.id] || { votes: [], comments: [] };
          const comments = data.comments || [];
          const voted = Boolean(user && (data.votes || []).includes(user.id));
          const author = report.reporterName || "A community member";
          return <article className={styles.thread} key={report.id}>
            <div className={styles.threadHead}><div className={styles.avatar}>{initials(author)}</div><div className={styles.authorBlock}><strong>{author}</strong><span>Started a local discussion · {timeAgo(report.createdAt)}</span></div><span className={`${styles.status} ${report.status === "Resolved" ? styles.resolved : report.status === "In Progress" ? styles.progress : ""}`}>{report.status || "Submitted"}</span></div>
            <div className={styles.threadBody}><div className={styles.tagRow}><span className={styles.category}>{report.category || "Community"}</span><span className={styles.location}>⌖ {report.location || "Location not specified"}</span></div><h3>{report.title || `${report.category || "Community"} issue`}</h3><p>{report.description || "A neighbour has raised this issue for the community to discuss."}</p>{report.image && <img className={styles.photo} src={report.image} alt="Photo attached to community discussion" />}</div>
            <div className={styles.threadActions}><button className={voted ? styles.supportActive : styles.supportButton} onClick={() => toggleVote(report)} aria-pressed={voted}>{voted ? "♥ Supported" : "♡ Support"}<b>{(data.votes || []).length}</b></button><span className={styles.commentCount}>▤ {comments.length} {comments.length === 1 ? "comment" : "comments"}</span><span className={styles.priority}>{report.priority || "Normal"} priority</span></div>
            <section className={styles.commentSection} aria-label={`Comments on ${report.title || "this issue"}`}>
              <div className={styles.commentHeading}><h4>Conversation</h4><span>{comments.length ? `${comments.length} ${comments.length === 1 ? "reply" : "replies"}` : "Be the first to reply"}</span></div>
              {comments.length > 0 ? <div className={styles.commentList}>{comments.map(comment => <div className={styles.comment} key={comment.id}><div className={styles.commentAvatar}>{initials(comment.name)}</div><div className={styles.commentContent}><div className={styles.commentByline}><strong>{comment.name || "Neighbour"}</strong><time>{timeAgo(comment.createdAt)}</time></div><p>{comment.text}</p></div></div>)}</div> : <p className={styles.noComments}>No replies yet. Add a helpful thought or share what you know.</p>}
              <form className={styles.replyForm} onSubmit={e => { e.preventDefault(); addComment(report); }}><div className={styles.replyAvatar}>{user ? initials(user.name) : "?"}</div><input value={drafts[report.id] || ""} onChange={e => setDrafts({ ...drafts, [report.id]: e.target.value })} maxLength={400} placeholder={user ? "Write a thoughtful reply..." : "Sign in to join the conversation"} aria-label="Write a comment"/><button type="submit" disabled={!user || !(drafts[report.id] || "").trim()}>Reply <span>↗</span></button></form>
            </section>
          </article>;
        })}</div> : <div className={styles.empty}><span>◎</span><h2>{search || category !== "All topics" ? "No conversations found" : "The conversation starts here"}</h2><p>{search || category !== "All topics" ? "Try another search or choose a different topic." : "When a neighbour raises an issue, it will appear here for everyone to discuss."}</p><button onClick={() => { setSearch(""); setCategory("All topics"); }}>Show all discussions</button></div>}
        <p className={styles.demoNote}>Community activity is currently saved in this browser only. Comments and support votes are not synced between devices.</p>
      </section>
    </div>
  </main>;
}
export default Community;
