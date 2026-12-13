import { Link } from "react-router-dom";
import styles from "./IssueCategories.module.css";

const categories = [
  {
    id: "01",
    title: "Roads & footpaths",
    text: "Potholes, damaged roads and unsafe walking paths.",
    image: "https://img.sbs.co.kr/newimg/news/20200811/201460312.jpg",
    alt: "A water-filled pothole in a damaged urban road",
  },
  {
    id: "02",
    title: "Water & drainage",
    text: "Leaks, water supply concerns and blocked drains.",
    image: "https://static.wixstatic.com/media/0d91a0_1a3aa51447d94964af0929eb8302f859~mv2.jpg/v1/fill/w_1200,h_800,al_c,q_85/0d91a0_1a3aa51447d94964af0929eb8302f859~mv2.jpg",
    alt: "Water flooding an urban street after a water main leak",
  },
  {
    id: "03",
    title: "Electricity",
    text: "Streetlight faults, outages and damaged public fixtures.",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",
    alt: "An illuminated urban street at night",
  },
  {
    id: "04",
    title: "Cleanliness",
    text: "Overflowing bins, litter and sanitation concerns.",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=85",
    alt: "Recycling and waste bins in a public area",
  },
  {
    id: "05",
    title: "Public spaces",
    text: "Parks, community areas and shared facilities.",
    image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1200&q=85",
    alt: "A green urban park with a walking path and trees",
  },
  {
    id: "06",
    title: "Public safety",
    text: "Hazards and local safety concerns that need attention.",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=85",
    alt: "People moving through a busy public city space",
  },
];

function IssueCategories() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div><span className={styles.eyebrow}>WHAT CAN YOU REPORT?</span><h2>Everyday issues.<br /><em>One place to raise them.</em></h2></div>
          <p>From a broken streetlight to a blocked drain, choose the category that best describes what is happening around you.</p>
        </div>
        <div className={styles.grid}>
          {categories.map((item) => (
            <Link key={item.id} to={`/report?category=${encodeURIComponent(item.title)}`} className={styles.card}>
              <div className={styles.imageWrap}>
                <img src={item.image} alt={item.alt} loading="lazy" />
              </div>
              <div className={styles.cardBody}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className={styles.arrow} aria-hidden="true">↗</span>
              </div>
            </Link>
          ))}
        </div>
        <div className={styles.bottom}><span>Can't find the right category?</span><Link to="/report">Start a general report <b>↗</b></Link></div>
      </div>
    </section>
  );
}
export default IssueCategories;
