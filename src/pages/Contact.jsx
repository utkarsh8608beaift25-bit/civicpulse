import { useState } from "react";
import styles from "./Contact.module.css";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", topic: "General question", message: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (form.name.trim().length < 2 || form.message.trim().length < 10) {
      setError("Please enter your name and a message of at least 10 characters.");
      return;
    }
    try {
      const key = "civicpulseContactMessages";
      const messages = JSON.parse(localStorage.getItem(key) || "[]");
      messages.unshift({ ...form, id: `msg-${Date.now()}`, createdAt: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(messages));
      setSent(true);
      setForm({ name: "", email: "", topic: "General question", message: "" });
    } catch {
      setError("Your message could not be saved in this browser. Please try again.");
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}><span /> THE CIVICPULSE CONNECTION DESK</p>
          <h1>Big idea?<br /><em>Let’s talk.</em></h1>
          <p className={styles.heroText}>A better neighbourhood starts when someone speaks up. Questions, feedback, wild ideas. Bring them all.</p>
          <div className={styles.heroFoot}><span className={styles.pulseDot} /> YOUR CITY. YOUR VOICE. OUR CONVERSATION.</div>
        </div>
        <div className={styles.heroArt} aria-label="Decorative speech bubble illustration">
          <div className={`${styles.orbit} ${styles.orbitOne}`} /><div className={`${styles.orbit} ${styles.orbitTwo}`} />
          <div className={`${styles.bubble} ${styles.bubbleBack}`}>✳</div>
          <div className={`${styles.bubble} ${styles.bubbleMain}`}><span>HEY<br />THERE!</span><i>↗</i></div>
          <div className={styles.artTag}>GOOD THINGS<br />START HERE</div>
          <span className={styles.sparkle}>✦</span><span className={styles.sparkleTwo}>✳</span>
        </div>
      </section>

      <section className={styles.contactGrid}>
        <aside className={styles.leftColumn}>
          <div className={styles.sectionLabel}>01 / PICK A TOPIC</div>
          <h2>What’s on<br />your mind?</h2>
          <p className={styles.sideIntro}>Choose what you’re reaching out about, then drop us the details. We’ve made it simple.</p>
          <div className={styles.topicList}>
            <div className={styles.topic}><span className={styles.topicIcon}>↗</span><div><strong>Platform feedback</strong><small>Ideas to make CivicPulse better</small></div></div>
            <div className={styles.topic}><span className={styles.topicIcon}>?</span><div><strong>General questions</strong><small>How the platform works</small></div></div>
            <div className={styles.topic}><span className={styles.topicIcon}>✳</span><div><strong>Partnership & ideas</strong><small>Something exciting to build together</small></div></div>
          </div>
          <div className={styles.noteCard}><span>GOOD TO KNOW</span><p>This is a frontend demo. Messages are saved in this browser only, not emailed to a support team.</p><b>LOCAL DEMO · NOT LIVE SUPPORT</b></div>
        </aside>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formTop}><div><span className={styles.sectionLabel}>02 / SEND A MESSAGE</span><h2>Make some noise.</h2></div><span className={styles.formMark}>✳</span></div>
          <p className={styles.formIntro}>Fill this in and your message will be saved in the demo.</p>
          {sent && <div className={styles.success} role="status"><strong>Message saved. Nice one!</strong><span>Your message is stored locally in this browser.</span><button type="button" onClick={() => setSent(false)} aria-label="Dismiss">×</button></div>}
          <div className={styles.fieldRow}>
            <label>Your name<input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Alex Morgan" autoComplete="name" minLength={2} maxLength={80} required /></label>
            <label>Email address<input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" autoComplete="email" maxLength={120} required /></label>
          </div>
          <label>What’s this about?<select name="topic" value={form.topic} onChange={handleChange}><option>General question</option><option>Platform feedback</option><option>Report an issue</option><option>Partnership & ideas</option><option>Other</option></select></label>
          <label>Your message<textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us what’s happening..." rows="5" minLength={10} maxLength={1200} required /></label>
          {error && <p className={styles.error} role="alert">{error}</p>}
          <div className={styles.submitRow}><span>MAKE IT COUNT.<br /><small>Minimum 10 characters</small></span><button className={styles.submit} type="submit">Send message <b>↗</b></button></div>
        </form>
      </section>
      <div className={styles.bottomStrip}><span>ONE MESSAGE CAN START A MOVEMENT.</span><span>KEEP THE CITY TALKING <b>✳</b></span></div>
    </main>
  );
}

export default Contact;
