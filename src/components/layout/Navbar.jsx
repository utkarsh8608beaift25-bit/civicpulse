import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getNotifications, markAllNotificationsRead, markNotificationRead, subscribeNotifications, clearNotifications } from "../../utils/notificationStorage";
import styles from "./Navbar.module.css";

const links = [
  { label: "Home", to: "/", end: true },
  { label: "About", to: "/about" },
  { label: "My Reports", to: "/my-reports" },
  { label: "Explore Map", to: "/explore-map" },
  { label: "Community", to: "/community" },
  { label: "Contact", to: "/contact" },
];
function MenuIcon({ open }) { return open ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg> : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>; }
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const location = useLocation();
  const { user } = useAuth();
  useEffect(() => {
    const refresh = () => setNotifications(getNotifications(user?.id));
    refresh();
    return subscribeNotifications(refresh);
  }, [user?.id]);
  const unreadCount = notifications.filter((item) => !item.read).length;
  useEffect(() => { setMenuOpen(false); setNotificationsOpen(false); }, [location.pathname]);
  useEffect(() => { if (!menuOpen) return undefined; const close = (event) => { if (event.key === "Escape") setMenuOpen(false); }; window.addEventListener("keydown", close); return () => window.removeEventListener("keydown", close); }, [menuOpen]);
  return <header className={styles.header}><nav className={styles.navbar} aria-label="Main navigation">
    <Link className={styles.brand} to="/" aria-label="CivicPulse home"><span className={styles.brandMark} aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M16 3.5 27.5 10v12L16 28.5 4.5 22V10L16 3.5Z" /><path d="M8.5 16h5l2.2-5 3.2 10 2.1-5h2.5" /></svg></span><span className={styles.brandText}>Civic<span>Pulse</span><small>Better streets. Stronger communities.</small></span></Link>
    <div className={`${styles.navContent} ${menuOpen ? styles.open : ""}`}><ul className={styles.navLinks}>{links.map(({ label, to, end }) => <li key={to}><NavLink to={to} end={end} className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ""}`}>{label}</NavLink></li>)}</ul>
      <div className={styles.accountActions}>{user ? <>
        <div className={styles.notificationWrap}>
          <button type="button" className={styles.notificationButton} aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`} aria-expanded={notificationsOpen} onClick={() => setNotificationsOpen((open) => !open)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></svg>
            {unreadCount > 0 && <span className={styles.notificationBadge}>{unreadCount > 9 ? "9+" : unreadCount}</span>}
          </button>
          {notificationsOpen && <section className={styles.notificationPanel} aria-label="Notifications">
            <div className={styles.notificationHeader}><div><strong>Notifications</strong><small>{unreadCount ? `${unreadCount} unread updates` : "You're all caught up"}</small></div><button type="button" onClick={() => markAllNotificationsRead(user.id)} disabled={!unreadCount}>Mark all read</button></div>
            <div className={styles.notificationList}>
              {notifications.length ? notifications.slice(0, 8).map((item) => <Link key={item.id} to={item.link || "/my-reports"} className={`${styles.notificationItem} ${item.read ? "" : "unread"}`} onClick={() => { markNotificationRead(user.id, item.id); setNotificationsOpen(false); }}>
                <span className={`${styles.notificationIcon} ${styles[item.type] || ""}`}>{item.type === "vote" ? "↑" : item.type === "comment" ? "✎" : "✓"}</span><span className={styles.notificationCopy}><strong>{item.title}</strong><span>{item.message}</span><small>{new Date(item.createdAt).toLocaleString()}</small></span>{!item.read && <i className={styles.unreadDot} />}
              </Link>) : <div className={styles.notificationEmpty}><span>♧</span><strong>No notifications yet</strong><p>Updates about your reports and community activity will appear here.</p></div>}
            </div>
            {notifications.length > 0 && <div className={styles.notificationFooter}><button type="button" onClick={() => clearNotifications(user.id)}>Clear all notifications</button></div>}
          </section>}
        </div>
        <Link className={styles.accountButton} to="/profile">{user.name.split(" ")[0]}'s profile</Link>
      </> : <><Link className={styles.signInButton} to="/login">Sign in</Link><Link className={styles.accountButton} to="/register">Join CivicPulse</Link></>}</div>
      <Link className={styles.reportButton} to="/report"><span>Report an issue</span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5" /></svg></Link>
    </div>
    <button type="button" className={styles.menuButton} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><MenuIcon open={menuOpen} /></button>
  </nav></header>;
}
export default Navbar;
