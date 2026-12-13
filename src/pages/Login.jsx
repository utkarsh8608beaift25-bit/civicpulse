import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import styles from "./SignIn.module.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  function submit(event) {
    event.preventDefault(); setError("");
    try { login(form); navigate(location.state?.from?.pathname || "/profile", { replace: true }); }
    catch (err) { setError(err.message); }
  }
  return (
    <section className={styles.page}><div className={styles.shell}>
      <div className={styles.story}>
        <p className={styles.eyebrow}>WELCOME BACK, NEIGHBOUR</p>
        <h1 className={styles.title}>Your city is better when you're part of it.</h1>
        <p className={styles.intro}>Sign in to follow the issues you've raised, join local conversations and keep your neighbourhood moving forward.</p>
        <div className={styles.storyNote}>
          <span className={styles.noteMark}>✦</span>
          <span><strong>Your neighbourhood, in the loop.</strong><br />Small actions add up. Pick up where you left off and stay connected to the changes around you.</span>
        </div>
        <div className={styles.storyStats}>
          <div><strong>01</strong><span>Raise a concern</span></div>
          <div><strong>02</strong><span>Join the conversation</span></div>
          <div><strong>03</strong><span>See change happen</span></div>
        </div>
      </div>
      <div className={styles.card}>
        <div className={styles.cardHead}>
          <span className={styles.cardIcon}>↗</span>
          <div><p className={styles.cardKicker}>YOUR CIVICPULSE ACCOUNT</p><h2>Good to have you back.</h2><p>Sign in and pick up where your community left off.</p></div>
        </div>
        <form className={styles.form} onSubmit={submit}>
        <label className={styles.field}>Email address<input type="email" autoComplete="email" required value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} placeholder="you@example.com" /></label>
        <label className={styles.field}>Password<input type="password" autoComplete="current-password" required value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} placeholder="Enter your password" /></label>
        {error && <p className={styles.error} role="alert">{error}</p>}
        <button className={styles.submit} type="submit">Sign in to CivicPulse</button>
      </form><p className={styles.switch}>New to CivicPulse? <Link to="/register">Create an account</Link></p>
      <p className={styles.notice}>Prototype authentication: accounts are stored in this browser only. Do not use a real or reused password. Secure multi-device authentication will be added with Firebase in Phase 8.</p></div>
    </div></section>
  );
}
