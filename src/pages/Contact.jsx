import { useState } from "react";
import styles from "./Contact.module.css";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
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
      setForm({ name: "", email: "", message: "" });
    } catch {
      setError("Your message could not be saved in this browser. Please try again.");
    }
  }

  return (
    <section className={styles.page}>
      <div className={styles.hero}>
        <p className={styles.eyebrow}>GET IN TOUCH</p>
        <h1>Good communities start with a conversation.</h1>
        <p>Have a question, suggestion, or feedback about CivicPulse? Send us a note.</p>
      </div>

      <div className={styles.content}>
        <aside className={styles.info}>
          <span className={styles.infoIcon} aria-hidden="true">✳</span>
          <h2>We’re listening.</h2>
          <p>Whether you have an idea to improve the platform or need help finding your way around, your feedback matters.</p>
          <div className={styles.infoItem}><span>01</span><div><strong>Platform feedback</strong><small>Share ideas that could make CivicPulse better.</small></div></div>
          <div className={styles.infoItem}><span>02</span><div><strong>General questions</strong><small>Ask us about how the demo platform works.</small></div></div>
          <div className={styles.demoNote}>Demo contact form <small>Messages are saved locally in this browser. They are not emailed or sent to a support team.</small></div>
        </aside>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formHeading}><span>YOUR MESSAGE</span><h2>Let’s talk</h2><p>Fill in the details below and we’ll keep your message in this demo.</p></div>
          {sent && <div className={styles.success} role="status"><strong>Message saved successfully.</strong><span>Your message is stored in this browser for the demo.</span><button type="button" onClick={() => setSent(false)} aria-label="Dismiss">×</button></div>}
          <label>Your name<input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Alex Morgan" autoComplete="name" minLength={2} maxLength={80} required /></label>
          <label>Email address<input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" autoComplete="email" maxLength={120} required /></label>
          <label>How can we help?<textarea name="message" value={form.message} onChange={handleChange} placeholder="Write your message here..." rows="5" minLength={10} maxLength={1200} required /></label>
          {error && <p className={styles.error} role="alert">{error}</p>}
          <button className={styles.submit} type="submit">Save message <span aria-hidden="true">↗</span></button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
