import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import styles from "./Join.module.css";

export default function Register() {
  const { register } = useAuth(); const navigate = useNavigate();
  const [form,setForm]=useState({name:"",email:"",password:"",confirmPassword:""}); const [error,setError]=useState("");
  function submit(event){event.preventDefault();setError("");if(form.password.length<8){setError("Password must contain at least 8 characters.");return;}if(form.password!==form.confirmPassword){setError("Passwords do not match.");return;}try{register(form);navigate("/profile",{replace:true});}catch(err){setError(err.message);}}
  return (
    <section className={styles.page}><div className={styles.shell}>
      <div className={styles.story}>
        <p className={styles.eyebrow}>JOIN CIVICPULSE</p>
        <h1 className={styles.title}>Good neighbourhoods don't happen by accident.</h1>
        <p className={styles.intro}>Create your account and become part of the people who notice, discuss and improve the places they call home.</p>
        <ul className={styles.perks}><li>Raise local issues and track progress</li><li>Join conversations with your neighbours</li><li>Support ideas that make a difference</li></ul>
      </div>
      <div className={styles.card}><div className={styles.cardHead}><span className={styles.cardMark}>✦</span><p className={styles.cardEyebrow}>YOUR COMMUNITY STARTS HERE</p><h2 className={styles.cardTitle}>Create your account</h2><p className={styles.cardIntro}>A few details and you’re in.</p></div><form className={styles.form} onSubmit={submit}>
        <label className={styles.field}>Full name<input autoComplete="name" required minLength={2} value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name" /></label>
        <label className={styles.field}>Email address<input type="email" autoComplete="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" /></label>
        <label className={styles.field}>Password<input type="password" autoComplete="new-password" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="At least 8 characters" /></label>
        <label className={styles.field}>Confirm password<input type="password" autoComplete="new-password" required value={form.confirmPassword} onChange={e=>setForm({...form,confirmPassword:e.target.value})} placeholder="Enter password again" /></label>
        {error&&<p className={styles.error} role="alert">{error}</p>}
        <button className={styles.submit} type="submit">Create my account</button>
      </form><p className={styles.switch}>Already registered? <Link to="/login">Sign in</Link></p>
      <p className={styles.notice}>Prototype only: account data is stored locally in this browser. Use a test password. Firebase Auth and secure server-side identity are planned for Phase 8.</p></div>
    </div></section>
  );
}
