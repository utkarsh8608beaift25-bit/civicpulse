import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import styles from "./Profile.module.css";

export default function Profile() {
  const { user, logout, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || "");
  const [saved, setSaved] = useState(false);

  function save(event) {
    event.preventDefault();
    updateProfile({ name });
    setSaved(true);
  }

  function signOut() {
    logout();
    navigate("/", { replace: true });
  }

  const initial = (user?.name || "C").trim().charAt(0).toUpperCase();
  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" })
    : "Today";

  return (
    <main className={styles.page}>
      <div className={styles.ambient} aria-hidden="true" />
      <div className={styles.wrap}>
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}><span className={styles.kickerDot} /> CIVICPULSE / ACCOUNT CENTER</p>
            <h1>Your space.<br /><em>Your city.</em></h1>
            <p className={styles.heroText}>The person behind the progress. Keep your account details sharp and stay connected to the neighbourhood you help shape.</p>
          </div>
          <div className={styles.heroStamp} aria-label="CivicPulse account owner">
            <div className={styles.stampOrbit}><span>CP</span></div>
            <strong>THE<br />NEIGHBOURHOOD<br />STARTS HERE.</strong>
            <small>ACCOUNT OWNER</small>
          </div>
          <div className={styles.heroIndex}>PROFILE <b>01</b></div>
        </header>

        <section className={styles.content}>
          <aside className={styles.identityPanel}>
            <div className={styles.identityTop}>
              <span className={styles.panelLabel}>YOUR IDENTITY</span>
              <span className={styles.liveBadge}><i /> ACTIVE ACCOUNT</span>
            </div>
            <div className={styles.avatarFrame}>
              <div className={styles.avatar}>{initial}</div>
              <span className={styles.avatarSpark}>✦</span>
            </div>
            <h2>{user?.name || "CivicPulse Member"}</h2>
            <p className={styles.email}>{user?.email || "No email available"}</p>
            <div className={styles.ownerTag}><span>✦</span> CIVICPULSE ACCOUNT OWNER</div>
            <div className={styles.identityRule} />
            <p className={styles.identityQuote}>“Better streets are built by people who care enough to speak up.”</p>
            <div className={styles.memberMeta}><span>MEMBER SINCE</span><strong>{memberSince}</strong></div>
          </aside>

          <section className={styles.settingsPanel}>
            <div className={styles.sectionHead}>
              <div><span className={styles.panelLabel}>PERSONAL DETAILS</span><h2>Make it yours.</h2></div>
              <span className={styles.editMark}>EDIT / 01</span>
            </div>
            <p className={styles.sectionIntro}>Update the name people see when you take part in your community.</p>
            <form className={styles.form} onSubmit={save}>
              <label className={styles.field}>DISPLAY NAME
                <input required minLength={2} maxLength={60} value={name} onChange={event => { setName(event.target.value); setSaved(false); }} placeholder="Your name" />
              </label>
              <div className={styles.field}>
                EMAIL ADDRESS
                <div className={styles.readonly}>{user?.email || "No email available"}<span>VERIFIED PROFILE</span></div>
              </div>
              {saved && <p className={styles.success} role="status"><span>✓</span> Your profile has been updated.</p>}
              <button className={styles.saveButton} type="submit"><span>Save profile changes</span><b>↗</b></button>
            </form>
            <div className={styles.quickLinks}>
              <div><span className={styles.panelLabel}>YOUR CIVIC ACTIVITY</span><p>Ready to see what’s happening around you?</p></div>
              <Link to="/my-reports">Explore my reports <b>↗</b></Link>
            </div>
            <div className={styles.bottomRow}>
              <p>Local prototype account · Your profile is stored on this browser.</p>
              <button className={styles.signOut} onClick={signOut}>Sign out <span>↗</span></button>
            </div>
          </section>
        </section>
        <footer className={styles.footer}><span>CIVICPULSE</span><span>BUILT FOR PEOPLE WHO CARE.</span><span>PROFILE / 01</span></footer>
      </div>
    </main>
  );
}
