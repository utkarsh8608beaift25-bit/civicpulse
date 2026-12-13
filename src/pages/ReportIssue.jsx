import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { saveReport } from "../utils/reportStorage";
import { addNotification } from "../utils/notificationStorage";
import { CircleMarker, MapContainer, TileLayer, useMap, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import styles from "./ReportIssue.module.css";

const categories = ["Roads", "Water", "Electricity", "Cleanliness", "Street Lights", "Public Safety", "Parks & Public Spaces", "Public Transport", "Other"];
const priorities = ["Low", "Medium", "High", "Urgent"];
const DEFAULT_CENTER = [30.484, 76.594];

function LocationClickHandler({ onSelect }) {
  useMapEvents({
    click(event) {
      onSelect({ lat: event.latlng.lat, lng: event.latlng.lng });
    },
  });
  return null;
}

function LocationMapControls({ selected, onLocate, locateError }) {
  const map = useMap();
  const [busy, setBusy] = useState(false);
  function locate() {
    if (!navigator.geolocation) {
      onLocate(null, "Your browser does not support location detection.");
      return;
    }
    setBusy(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const point = { lat: coords.latitude, lng: coords.longitude };
        map.flyTo([point.lat, point.lng], 16, { duration: 1 });
        onLocate(point, "");
        setBusy(false);
      },
      () => {
        onLocate(null, "Location access was unavailable. Allow location permission or select a point on the map.");
        setBusy(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  }
  return (
    <div className={styles.mapTools}>
      <button type="button" onClick={locate} disabled={busy}>
        {busy ? "Finding location..." : "◎ Use my current location"}
      </button>
      {locateError && <span role="alert">{locateError}</span>}
    </div>
  );
}

function ReportLocationPicker({ point, onChange, error, setError }) {
  const marker = point ? [point.lat, point.lng] : null;
  return (
    <div className={styles.locationPicker}>
      <div className={styles.locationHeading}>
        <div>
          <strong>Pin the issue on the map</strong>
          <span>Click anywhere on the map to place or move the marker.</span>
        </div>
        <span className={styles.locationRequired}>Required</span>
      </div>
      <div className={styles.pickerMap}>
        <MapContainer center={DEFAULT_CENTER} zoom={13} scrollWheelZoom className={styles.pickerLeaflet}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <LocationClickHandler onSelect={(next) => { setError(""); onChange(next); }} />
          <LocationMapControls selected={false} onLocate={(next, message) => {
            if (next && next !== "loading") { setError(""); onChange(next); }
            else if (message) setError(message);
          }} />
          {marker && <CircleMarker center={marker} radius={10} pathOptions={{ color: "#fff", weight: 3, fillColor: "#16865b", fillOpacity: 1 }} />}
        </MapContainer>
      </div>
      {point ? (
        <div className={styles.selectedLocation}>
          <span className={styles.locationCheck}>✓</span>
          <div><strong>Location selected</strong><small>Latitude {point.lat.toFixed(6)} · Longitude {point.lng.toFixed(6)}</small></div>
          <button type="button" onClick={() => onChange(null)}>Clear pin</button>
        </div>
      ) : (
        <p className={styles.locationHint}>No map location selected yet. Select a point to attach exact coordinates to this report.</p>
      )}
      {error && <p className={styles.locationError} role="alert">{error}</p>}
    </div>
  );
}

function ReportIssue() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    category: searchParams.get("category") || "",
    title: "",
    location: "",
    description: "",
    priority: "Medium",
  });
  const [point, setPoint] = useState(null);
  const [locationError, setLocationError] = useState("");
  const [image, setImage] = useState("");
  const [imageName, setImageName] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const descriptionCount = useMemo(() => form.description.length, [form.description]);

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function handleImage(event) {
    const file = event.target.files?.[0];
    setError("");
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file.");
      event.target.value = "";
      return;
    }
    if (file.size > 700 * 1024) {
      setError("Please choose an image smaller than 700 KB to keep local storage reliable.");
      event.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setImage(String(reader.result || ""));
      setImageName(file.name);
    };
    reader.onerror = () => setError("We couldn't read that image. Please try another one.");
    reader.readAsDataURL(file);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (!user?.id) {
      setError("Please sign in before submitting a report.");
      return;
    }
    if (!point) {
      setLocationError("Please select the issue location on the map before submitting.");
      return;
    }
    setIsSubmitting(true);
    try {
      const createdAt = new Date().toISOString();
      saveReport({
        id: globalThis.crypto?.randomUUID?.() || `report-${Date.now()}`,
        userId: user.id,
        reporterName: user.name,
        category: form.category,
        title: form.title.trim(),
        location: form.location.trim(),
        description: form.description.trim(),
        priority: form.priority,
        image,
        lat: point.lat,
        lng: point.lng,
        status: "Submitted",
        createdAt,
        date: new Date(createdAt).toLocaleDateString(),
        reference: `CP-${Date.now().toString().slice(-7)}`,
      });
      addNotification(user.id, {
        type: "report",
        title: "Report submitted successfully",
        message: `Your ${form.category || "civic issue"} report is now in the community tracker.`,
        link: "/my-reports",
      });
      navigate("/my-reports", { state: { submitted: true } });
    } catch (storageError) {
      setError(storageError.message || "Your report could not be saved. Please try again.");
      setIsSubmitting(false);
    }
  }

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}><span className={styles.eyebrowMark} /> CIVIC ACTION / ISSUE REPORTING</p>
          <h1>See something<br /><em>that needs fixing?</em></h1>
          <p className={styles.heroText}>Put the problem on the map. Give your neighbours and community a clear picture of what needs attention.</p>
          <div className={styles.heroMeta}>
            <span><b>01</b> Describe the issue</span>
            <span><b>02</b> Pin the location</span>
            <span><b>03</b> Send it to the community</span>
          </div>
        </div>
        <div className={styles.heroVisual} aria-hidden="true">
          <div className={styles.signalRing}><span className={styles.signalCore}>!</span></div>
          <span className={styles.visualLabel}>LOCAL ISSUE<br />DETECTED</span>
          <span className={styles.visualCoordinates}>CP / FIELD REPORT</span>
        </div>
      </section>

      <div className={styles.contentGrid}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formIntro}>
            <div>
              <p className={styles.sectionEyebrow}>THE REPORT</p>
              <h2>Tell us what happened.</h2>
              <p>Clear details help people understand the issue and where it needs attention.</p>
            </div>
            <span className={styles.formIndex}>FORM <b>01 / 04</b></span>
          </div>

          <div className={styles.formGrid}>
            <label>Issue category
              <select name="category" value={form.category} onChange={handleChange} required>
                <option value="">Select a category</option>
                {categories.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label>Priority
              <select name="priority" value={form.priority} onChange={handleChange}>
                {priorities.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
          </div>

          <label>Report title
            <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Large pothole near the bus stop" minLength={5} maxLength={90} required />
          </label>

          <label>Issue location
            <input name="location" value={form.location} onChange={handleChange} placeholder="Street, landmark or neighbourhood" minLength={3} maxLength={120} required />
            <span className={styles.helper}>Add a street or landmark, then pin the exact spot below.</span>
          </label>

          <ReportLocationPicker point={point} onChange={setPoint} error={locationError} setError={setLocationError} />

          <label>Description
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Describe what happened, where it is, and how it affects the community..." rows="6" minLength={20} maxLength={1000} required />
            <span className={styles.helper}>{descriptionCount}/1000 characters (minimum 20)</span>
          </label>

          <label>Photo evidence <span className={styles.optional}>OPTIONAL</span>
            <input className={styles.fileInput} type="file" accept="image/*" onChange={handleImage} />
            <span className={styles.helper}>One image, up to 700 KB. Stored locally in this browser for the demo.</span>
          </label>
          {image && <div className={styles.imagePreview}><img src={image} alt="Selected report evidence" /><div><strong>{imageName}</strong><button type="button" onClick={() => { setImage(""); setImageName(""); }}>Remove photo</button></div></div>}

          {error && <p className={styles.error} role="alert">{error}</p>}
          <div className={styles.formFooter}>
            <p>Submitting as <strong>{user?.name || "Signed-in citizen"}</strong></p>
            <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Submitting..." : "Submit issue report"}<span aria-hidden="true"> ↗</span></button>
          </div>
          <p className={styles.storageNote}>Demo mode: reports are saved in this browser and are not sent to a government department.</p>
        </form>

        <aside className={styles.guide}>
          <div className={styles.guideTop}><span className={styles.guideIcon}>i</span><span>REPORTING GUIDE</span></div>
          <h2>Make every detail count.</h2>
          <p className={styles.guideLead}>A useful report is specific, easy to locate and clear about its impact.</p>
          <div className={styles.guideSteps}>
            <div><span>01</span><section><strong>Be specific</strong><p>Use a clear title and explain what is wrong.</p></section></div>
            <div><span>02</span><section><strong>Pin the exact spot</strong><p>Place the map marker as close to the issue as possible.</p></section></div>
            <div><span>03</span><section><strong>Add visual context</strong><p>A photo can help neighbours recognise the problem.</p></section></div>
          </div>
          <div className={styles.privacyNote}><span>✓</span><p><strong>One community, clearer action.</strong><br />Your report will appear in your local demo tracker after submission.</p></div>
        </aside>
      </div>
    </main>
  );
}

export default ReportIssue;
