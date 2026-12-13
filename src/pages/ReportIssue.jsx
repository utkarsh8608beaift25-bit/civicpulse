import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./ReportIssue.module.css";

const STORAGE_KEY = "civicpulseReports";
const MAX_IMAGES = 3;
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const categories = [
  { value: "Roads", icon: "▰", description: "Potholes, damaged roads, footpaths" },
  { value: "Water", icon: "◒", description: "Leaks, water supply, drainage" },
  { value: "Electricity", icon: "ϟ", description: "Power cuts, exposed wires" },
  { value: "Cleanliness", icon: "✳", description: "Garbage, litter, sanitation" },
  { value: "Street Lights", icon: "☼", description: "Broken or missing street lights" },
  { value: "Public Safety", icon: "⌑", description: "Unsafe public spaces and hazards" },
];

const priorities = [
  { value: "Low", label: "Low", detail: "A minor issue" },
  { value: "Medium", label: "Medium", detail: "Needs attention" },
  { value: "High", label: "High", detail: "Needs urgent attention" },
];

function createReportId() {
  const date = new Date();
  const day = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, "0")}${String(date.getDate()).padStart(2, "0")}`;
  const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `CP-${day}-${suffix}`;
}

function readReports() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function resizeImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(`Could not read ${file.name}.`));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error(`${file.name} is not a valid image.`));
      image.onload = () => {
        const maxDimension = 1200;
        const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function ReportIssue() {
  const categoryFromUrl = useMemo(
    () => new URLSearchParams(window.location.search).get("category") || "",
    [],
  );
  const fileInputRef = useRef(null);
  const [form, setForm] = useState({
    name: "",
    category: categories.some((item) => item.value === categoryFromUrl) ? categoryFromUrl : "",
    title: "",
    location: "",
    description: "",
    priority: "Medium",
  });
  const [images, setImages] = useState([]);
  const [errors, setErrors] = useState({});
  const [imageError, setImageError] = useState("");
  const [locationState, setLocationState] = useState("idle");
  const [locationMessage, setLocationMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReport, setSubmittedReport] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  async function handleFiles(event) {
    const selected = Array.from(event.target.files || []);
    event.target.value = "";
    setImageError("");
    if (images.length + selected.length > MAX_IMAGES) {
      setImageError(`You can attach up to ${MAX_IMAGES} photos.`);
      return;
    }
    const next = [];
    for (const file of selected) {
      if (!file.type.startsWith("image/")) {
        setImageError("Please choose image files only.");
        continue;
      }
      if (file.size > MAX_IMAGE_SIZE) {
        setImageError(`${file.name} is larger than 5 MB. Choose a smaller image.`);
        continue;
      }
      try {
        next.push({ name: file.name, data: await resizeImage(file) });
      } catch (error) {
        setImageError(error.message);
      }
    }
    setImages((current) => [...current, ...next].slice(0, MAX_IMAGES));
  }

  function useCurrentLocation() {
    if (!navigator.geolocation) {
      setLocationMessage("Location services are not available in this browser. Enter the location manually.");
      return;
    }
    setLocationState("loading");
    setLocationMessage("Finding your location…");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const value = `GPS: ${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}`;
        setForm((current) => ({ ...current, location: value }));
        setErrors((current) => ({ ...current, location: "" }));
        setLocationState("success");
        setLocationMessage("Location captured. You can edit this field if needed.");
      },
      () => {
        setLocationState("error");
        setLocationMessage("We couldn't access your location. Check browser permissions or enter it manually.");
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Enter your name.";
    if (!form.category) next.category = "Choose an issue category.";
    if (!form.title.trim()) next.title = "Add a short title for this issue.";
    if (form.title.trim().length > 90) next.title = "Keep the title under 90 characters.";
    if (!form.location.trim()) next.location = "Add a location so the issue can be found.";
    if (form.description.trim().length < 20) next.description = "Please provide at least 20 characters of detail.";
    if (form.description.trim().length > 1200) next.description = "Description must be 1,200 characters or fewer.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    const report = {
      id: Date.now(),
      reportId: createReportId(),
      title: form.title.trim(),
      ...form,
      name: form.name.trim(),
      location: form.location.trim(),
      description: form.description.trim(),
      status: "Submitted",
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      createdAt: new Date().toISOString(),
      images,
    };
    try {
      const reports = readReports();
      localStorage.setItem(STORAGE_KEY, JSON.stringify([report, ...reports]));
      setSubmittedReport(report);
    } catch {
      setErrors({ form: "Your report could not be saved in this browser. Try removing one or more photos and submit again." });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submittedReport) {
    return (
      <section className={styles.successPage}>
        <div className={styles.successCard}>
          <div className={styles.successIcon} aria-hidden="true">✓</div>
          <p className={styles.eyebrow}>REPORT RECEIVED</p>
          <h1>Your voice is now part of the solution.</h1>
          <p className={styles.successCopy}>Your issue has been saved on this device. Keep this reference ID to find the report later.</p>
          <div className={styles.referenceBox}>
            <span>YOUR REPORT ID</span>
            <strong>{submittedReport.reportId}</strong>
          </div>
          <div className={styles.successMeta}>
            <span>{submittedReport.category}</span>
            <span>·</span>
            <span>{submittedReport.priority} priority</span>
            <span>·</span>
            <span>Submitted</span>
          </div>
          <div className={styles.successActions}>
            <Link to="/my-reports" className={styles.primaryButton}>View my reports <span aria-hidden="true">→</span></Link>
            <button type="button" className={styles.secondaryButton} onClick={() => window.location.reload()}>Submit another issue</button>
          </div>
          <p className={styles.localNotice}>Demo storage: reports are currently saved in this browser only. They are not yet sent to a municipal authority.</p>
        </div>
      </section>
    );
  }

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div>
          <p className={styles.eyebrow}>MAKE YOUR COMMUNITY HEARD</p>
          <h1>Report a local issue.</h1>
          <p className={styles.intro}>A clear report helps your community understand what needs attention. Share the details below.</p>
        </div>
        <aside className={styles.headerNote}>
          <span className={styles.noteIcon} aria-hidden="true">✳</span>
          <div><strong>Small details matter</strong><p>Add a precise location and a photo when possible.</p></div>
        </aside>
      </header>

      <div className={styles.formLayout}>
        <form className={styles.formCard} onSubmit={handleSubmit} noValidate>
          <section className={styles.formSection}>
            <div className={styles.sectionHeading}><span>01</span><div><h2>Issue details</h2><p>Tell us what is happening.</p></div></div>
            <div className={styles.fieldGrid}>
              <label className={styles.field}>
                <span>Your name <b>*</b></span>
                <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Utkarsh Gupta" autoComplete="name" aria-invalid={Boolean(errors.name)} />
                {errors.name && <small className={styles.error}>{errors.name}</small>}
              </label>
              <label className={styles.field}>
                <span>Issue title <b>*</b></span>
                <input name="title" value={form.title} onChange={handleChange} placeholder="e.g. Large pothole near the market" maxLength={90} aria-invalid={Boolean(errors.title)} />
                <small className={errors.title ? styles.error : styles.helper}>{errors.title || `${form.title.length}/90 characters`}</small>
              </label>
            </div>
            <fieldset className={styles.categoryFieldset}>
              <legend>Choose a category <b>*</b></legend>
              <div className={styles.categoryGrid}>
                {categories.map((category) => (
                  <button key={category.value} type="button" className={`${styles.categoryOption} ${form.category === category.value ? styles.categorySelected : ""}`} onClick={() => { setForm((current) => ({ ...current, category: category.value })); setErrors((current) => ({ ...current, category: "" })); }} aria-pressed={form.category === category.value}>
                    <span className={styles.categoryIcon} aria-hidden="true">{category.icon}</span>
                    <span><strong>{category.value}</strong><small>{category.description}</small></span>
                    <span className={styles.radioMark} aria-hidden="true" />
                  </button>
                ))}
              </div>
              {errors.category && <small className={styles.error}>{errors.category}</small>}
            </fieldset>
            <fieldset className={styles.priorityFieldset}>
              <legend>How urgent is it?</legend>
              <div className={styles.priorityOptions}>
                {priorities.map((priority) => (
                  <label key={priority.value} className={`${styles.priorityOption} ${form.priority === priority.value ? styles.prioritySelected : ""}`}>
                    <input type="radio" name="priority" value={priority.value} checked={form.priority === priority.value} onChange={handleChange} />
                    <span><strong>{priority.label}</strong><small>{priority.detail}</small></span>
                  </label>
                ))}
              </div>
            </fieldset>
          </section>

          <section className={styles.formSection}>
            <div className={styles.sectionHeading}><span>02</span><div><h2>Where is it?</h2><p>Help people identify the exact location.</p></div></div>
            <label className={styles.field}>
              <span>Issue location <b>*</b></span>
              <input name="location" value={form.location} onChange={handleChange} placeholder="Street, landmark, area or GPS coordinates" aria-invalid={Boolean(errors.location)} />
              {errors.location && <small className={styles.error}>{errors.location}</small>}
            </label>
            <div className={styles.locationRow}>
              <button type="button" className={styles.locationButton} onClick={useCurrentLocation} disabled={locationState === "loading"}><span aria-hidden="true">⌖</span>{locationState === "loading" ? "Finding location…" : "Use my current location"}</button>
              <span className={`${styles.locationMessage} ${locationState === "error" ? styles.error : ""}`}>{locationMessage || "Your browser will ask permission to access location."}</span>
            </div>
          </section>

          <section className={styles.formSection}>
            <div className={styles.sectionHeading}><span>03</span><div><h2>Add some context</h2><p>Describe the issue and attach photos if you have them.</p></div></div>
            <label className={styles.field}>
              <span>Description <b>*</b></span>
              <textarea name="description" value={form.description} onChange={handleChange} placeholder="What happened? How long has this been an issue? Who is affected?" rows={6} maxLength={1200} aria-invalid={Boolean(errors.description)} />
              <small className={errors.description ? styles.error : styles.helper}>{errors.description || `${form.description.length}/1,200 characters · At least 20 characters`}</small>
            </label>
            <div className={styles.uploadBlock}>
              <div className={styles.uploadHeading}><div><strong>Photos <span>(optional)</span></strong><p>Upload up to 3 images, maximum 5 MB each.</p></div><span className={styles.uploadCount}>{images.length}/{MAX_IMAGES}</span></div>
              <input ref={fileInputRef} className={styles.fileInput} type="file" accept="image/*" multiple onChange={handleFiles} />
              <button type="button" className={styles.uploadButton} onClick={() => fileInputRef.current?.click()} disabled={images.length >= MAX_IMAGES}><span aria-hidden="true">＋</span><strong>Add photos</strong><small>JPG, PNG or other image formats</small></button>
              {imageError && <small className={styles.error}>{imageError}</small>}
              {images.length > 0 && <div className={styles.previewGrid}>{images.map((image, index) => <div className={styles.preview} key={`${image.name}-${index}`}><img src={image.data} alt={`Selected upload ${index + 1}`} /><span title={image.name}>{image.name}</span><button type="button" aria-label={`Remove ${image.name}`} onClick={() => setImages((current) => current.filter((_, itemIndex) => itemIndex !== index))}>×</button></div>)}</div>}
            </div>
          </section>

          {errors.form && <p className={styles.formError} role="alert">{errors.form}</p>}
          <div className={styles.submitRow}><p>By submitting, you confirm these details are accurate to the best of your knowledge.</p><button className={styles.submitButton} type="submit" disabled={isSubmitting}>{isSubmitting ? "Submitting…" : "Submit report"}<span aria-hidden="true">→</span></button></div>
        </form>

        <aside className={styles.sidePanel}>
          <div className={styles.sideCard}><span className={styles.sideIcon} aria-hidden="true">✓</span><h3>What happens next?</h3><ol><li><span>1</span><div><strong>Your report is saved</strong><p>You receive a unique reference ID.</p></div></li><li><span>2</span><div><strong>Track your activity</strong><p>Find your submission in My Reports.</p></div></li><li><span>3</span><div><strong>Stay in the loop</strong><p>Follow status updates as the project grows.</p></div></li></ol></div>
          <div className={styles.privacyCard}><span aria-hidden="true">♧</span><div><strong>Share responsibly</strong><p>Do not include private information or photos of people without their permission.</p></div></div>
        </aside>
      </div>
    </main>
  );
}

export default ReportIssue;
