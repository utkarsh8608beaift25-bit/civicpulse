import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import styles from "./Auth.module.css";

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
  return <section className={styles.page}><div className={styles.shell}><p className={styles.eyebrow}>WELCOME BACK</p><h1 className={styles.title}>Sign in to CivicPulse.</h1><p className={styles.intro}>Access your profile and keep track of the issues you have raised.</p><div className={styles.card}><form className={styles.form} onSubmit={submit}><label className={styles.field}>Email address<input type="email" autoComplete="email" required value={form.email} onChange={(e)=>setForm({...form,email:e.target.value})} placeholder="you@example.com" /></label><label className={styles.field}>Password<input type="password" autoComplete="current-password" required value={form.password} onChange={(e)=>setForm({...form,password:e.target.value})} placeholder="Enter your password" /></label>{error && <p className={styles.error} role="alert">{error}</p>}<button className={styles.submit} type="submit">Sign in</button></form><p className={styles.switch}>New to CivicPulse? <Link to="/register">Create an account</Link></p><p className={styles.notice}>Prototype authentication: accounts are stored in this browser only. Do not use a real or reused password. Secure multi-device authentication will be added with Firebase in Phase 8.</p></div></div></section>;
}
