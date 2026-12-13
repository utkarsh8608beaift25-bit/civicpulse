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

function MapResize() {
  const map = useMap();
  useEffect(() => { const timer = window.setTimeout(() => map.invalidateSize(), 150); return () => window.clearTimeout(timer); }, [map]);
  return null;
}

function ExploreMap() {
  const [category, setCategory] = useState("All issues");
  const [status, setStatus] = useState("All statuses");
  const [query, setQuery] = useState("");
  const reports = useMemo(() => {
    const saved = getReports().filter((report) => Number.isFinite(Number(report.lat)) && Number.isFinite(Number(report.lng)));
    return [...saved, ...sampleReports];
  }, []);
  const filtered = reports.filter((report) =>
    (category === "All issues" || report.category === category) &&
    (status === "All statuses" || report.status === status) &&
    `${report.title} ${report.location} ${report.category}`.toLowerCase().includes(query.toLowerCase())
  );

  return <main className={styles.page}>
    <div className={styles.heading}>
      <div><span className={styles.eyebrow}>CIVIC PULSE / COMMUNITY</span><h1>Explore your city.</h1><p>See what needs attention around your community and follow local improvements.</p></div>
      <Link to="/report" className={styles.reportButton}>＋ Report an issue</Link>
    </div>
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarTop}><div><span className={styles.eyebrow}>LIVE COMMUNITY VIEW</span><h2>Reported issues</h2></div><span className={styles.count}>{filtered.length}</span></div>
        <label className={styles.searchLabel}>Search the map<input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search issue or location..." /></label>
        <label className={styles.filterLabel}>Category<select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className={styles.filterLabel}>Status<select value={status} onChange={(event) => setStatus(event.target.value)}>{["All statuses", "Submitted", "In Progress", "Resolved"].map((item) => <option key={item}>{item}</option>)}</select></label>
        <div className={styles.legend}><span className={styles.legendTitle}>STATUS LEGEND</span>{Object.entries(statusColor).map(([label, color]) => <span className={styles.legendItem} key={label}><i style={{ background: color }} />{label}</span>)}</div>
        <div className={styles.reportList}>
          {filtered.length ? filtered.map((report) => <article className={styles.reportItem} key={report.id}><div className={styles.itemTop}><span>{report.category || "Community"}</span><i style={{ background: statusColor[report.status] || statusColor.Submitted }} /></div><h3>{report.title}</h3><p>{report.location || "Location not specified"}</p><span className={styles.itemStatus}>{report.status || "Submitted"} · {report.priority || "Normal"} priority</span></article>) : <div className={styles.empty}><strong>No matching reports</strong><p>Try another category or search term.</p></div>}
        </div>
        <p className={styles.demoNote}>Demo map data is shown around Rajpura. Your saved reports appear here when they include map coordinates.</p>
      </aside>
      <section className={styles.mapPanel} aria-label="Interactive community map">
        <div className={styles.mapTop}><div><strong>Rajpura, Punjab</strong><span>Community issue map</span></div><span className={styles.mapBadge}>● Interactive map</span></div>
        <MapContainer center={[30.484, 76.594]} zoom={14} scrollWheelZoom className={styles.map}>
          <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <MapResize />
          {filtered.filter((report) => Number.isFinite(Number(report.lat)) && Number.isFinite(Number(report.lng))).map((report) => <CircleMarker key={report.id} center={[Number(report.lat), Number(report.lng)]} radius={9} pathOptions={{ color: "#ffffff", weight: 2, fillColor: statusColor[report.status] || statusColor.Submitted, fillOpacity: 0.95 }}>
            <Popup><div className={styles.popup}><span>{report.category}</span><strong>{report.title}</strong><p>{report.location}</p><small>{report.status} · {report.priority} priority</small></div></Popup>
          </CircleMarker>)}
        </MapContainer>
        <div className={styles.mapFoot}><span>Map data © OpenStreetMap contributors</span><span>{filtered.length} issues in view</span></div>
      </section>
    </div>
  </main>;
}
export default ExploreMap;
