import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from "react-leaflet";
import { Link } from "react-router-dom";
import { getReports } from "../utils/reportStorage";
import "leaflet/dist/leaflet.css";
import styles from "./ExploreMap.module.css";

const categories = ["All issues", "Roads", "Water", "Electricity", "Cleanliness", "Street Lights", "Public Safety", "Parks & Public Spaces", "Public Transport", "Other"];
const sampleReports = [
  { id: "demo-1", title: "Potholes on service road", category: "Roads", location: "Rajpura Bus Stand, Rajpura", description: "Several potholes are making this stretch difficult for commuters.", priority: "High", status: "In Progress", lat: 30.4842, lng: 76.5941 },
  { id: "demo-2", title: "Streetlight not working", category: "Street Lights", location: "Gagan Chowk, Rajpura", description: "The streetlight near the crossing has not been working.", priority: "Medium", status: "Submitted", lat: 30.4788, lng: 76.5922 },
  { id: "demo-3", title: "Garbage collection needed", category: "Cleanliness", location: "Nehru Park, Rajpura", description: "Waste has been accumulating near the park entrance.", priority: "Medium", status: "Resolved", lat: 30.4864, lng: 76.6001 },
  { id: "demo-4", title: "Water leakage", category: "Water", location: "Patiala Road, Rajpura", description: "Water is leaking from a roadside pipe.", priority: "Urgent", status: "In Progress", lat: 30.4921, lng: 76.5847 },
  { id: "demo-5", title: "Damaged footpath", category: "Roads", location: "Civil Lines, Rajpura", description: "The footpath surface is broken in multiple places.", priority: "Low", status: "Submitted", lat: 30.4747, lng: 76.6018 },
];
const statusColor = { Submitted: "#d69a2d", "In Progress": "#3786d8", Resolved: "#16865b" };
function MapResize() { const map = useMap(); useEffect(() => { const timer = window.setTimeout(() => map.invalidateSize(), 180); return () => window.clearTimeout(timer); }, [map]); return null; }

export default function ExploreMap() {
  const [category, setCategory] = useState("All issues");
  const [status, setStatus] = useState("All statuses");
  const [query, setQuery] = useState("");
  const reports = useMemo(() => {
    const saved = getReports().filter((r) => Number.isFinite(Number(r.lat)) && Number.isFinite(Number(r.lng)));
    return [...saved, ...sampleReports];
  }, []);
  const filtered = reports.filter((r) => (category === "All issues" || r.category === category) && (status === "All statuses" || r.status === status) && `${r.title} ${r.location} ${r.category}`.toLowerCase().includes(query.toLowerCase()));
  const resolved = filtered.filter((r) => r.status === "Resolved").length;
  const active = filtered.filter((r) => r.status !== "Resolved").length;

  return <main className={styles.page}>
    <section className={styles.hero}>
      <div className={styles.heroCopy}><span className={styles.eyebrow}><i /> COMMUNITY INTELLIGENCE</span><h1>See your city.<br/><em>Shape its future.</em></h1><p>Explore local concerns, understand what's happening nearby, and follow the improvements your community deserves.</p></div>
      <div className={styles.heroAction}>
        <div className={styles.heroPulseCard}>
          <div className={styles.pulseTop}><span className={styles.live}><i/> LIVE CITY PULSE</span><span className={styles.pulseTag}>RAJPURA</span></div>
          <div className={styles.pulseMain}><strong>{filtered.length.toString().padStart(2,"0")}</strong><span>community<br/>reports on the map</span></div>
          <div className={styles.pulseDivider}><span style={{width:`${filtered.length ? (resolved / filtered.length) * 100 : 0}%`}} /></div>
          <div className={styles.pulseStats}><span><i className={styles.pulseActive}/> {active} need attention</span><span><i className={styles.pulseResolved}/> {resolved} resolved</span></div>
          <Link to="/report" className={styles.reportButton}><span>＋</span> Report an issue <b>↗</b></Link>
        </div>
      </div>
      <div className={styles.heroOrb} aria-hidden="true" />
    </section>

    <section className={styles.metrics} aria-label="Community report summary">
      <article><span className={styles.metricIcon}>◎</span><div><strong>{filtered.length.toString().padStart(2,"0")}</strong><small>Visible reports</small></div></article>
      <article><span className={styles.metricIcon}>↗</span><div><strong>{active.toString().padStart(2,"0")}</strong><small>Need attention</small></div></article>
      <article><span className={styles.metricIcon}>✓</span><div><strong>{resolved.toString().padStart(2,"0")}</strong><small>Resolved issues</small></div></article>
      <div className={styles.metricNote}><span>●</span> Updates shown from the community demo map</div>
    </section>

    <section className={styles.workspace}>
      <aside className={styles.sidebar}>
        <div className={styles.sideHeading}><div><span className={styles.sideEyebrow}>FIND AN ISSUE</span><h2>Explore reports</h2></div><span className={styles.count}>{filtered.length}</span></div>
        <label className={styles.search}><span>⌕</span><input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search streets or issues" /></label>
        <label className={styles.field}>Issue category<select value={category} onChange={(e)=>setCategory(e.target.value)}>{categories.map((x)=><option key={x}>{x}</option>)}</select></label>
        <label className={styles.field}>Report status<select value={status} onChange={(e)=>setStatus(e.target.value)}>{["All statuses","Submitted","In Progress","Resolved"].map((x)=><option key={x}>{x}</option>)}</select></label>
        <div className={styles.legend}><span className={styles.legendTitle}>MAP KEY</span>{Object.entries(statusColor).map(([name,color])=><span key={name}><i style={{background:color}}/>{name}</span>)}</div>
        <div className={styles.listHeading}><strong>Recent community reports</strong><span>{filtered.length} found</span></div>
        <div className={styles.reportList}>{filtered.length ? filtered.map((r)=><article className={styles.reportItem} key={r.id}><div className={styles.itemMeta}><span>{r.category || "Community"}</span><i style={{background:statusColor[r.status] || statusColor.Submitted}}/></div><h3>{r.title}</h3><p><span>⌖</span>{r.location || "Location not specified"}</p><div className={styles.itemBottom}><span className={`${styles.status} ${r.status === "Resolved" ? styles.done : r.status === "In Progress" ? styles.progress : styles.pending}`}>{r.status || "Submitted"}</span><span>{r.priority || "Normal"} priority</span></div></article>) : <div className={styles.empty}><strong>No reports match these filters</strong><span>Try changing your search or category.</span></div>}</div>
        <div className={styles.sideFooter}>Showing demo reports around <strong>Rajpura, Punjab</strong>. Your saved reports appear when they include map coordinates.</div>
      </aside>

      <div className={styles.mapColumn}>
        <div className={styles.mapHeader}><div><span className={styles.mapEyebrow}>YOUR COMMUNITY, IN VIEW</span><h2>Rajpura <span>·</span> Punjab</h2><p>Explore reported issues across the neighbourhood</p></div><span className={styles.mapLive}><i/> Map is live</span></div>
        <div className={styles.mapFrame}><MapContainer center={[30.484,76.594]} zoom={14} scrollWheelZoom className={styles.map}><TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/><MapResize/>{filtered.filter((r)=>Number.isFinite(Number(r.lat))&&Number.isFinite(Number(r.lng))).map((r)=><CircleMarker key={r.id} center={[Number(r.lat),Number(r.lng)]} radius={9} pathOptions={{color:"#fff",weight:3,fillColor:statusColor[r.status]||statusColor.Submitted,fillOpacity:.98}}><Popup><div className={styles.popup}><span>{r.category}</span><strong>{r.title}</strong><p>{r.location}</p><small>{r.status} · {r.priority} priority</small></div></Popup></CircleMarker>)}</MapContainer><div className={styles.mapOverlay}><span className={styles.overlayDot}/> {filtered.length} reports displayed</div></div>
        <div className={styles.mapFooter}><span>Map tiles © OpenStreetMap contributors</span><span>Use + / − to zoom · Select a marker for details</span></div>
      </div>
    </section>
  </main>;
}
