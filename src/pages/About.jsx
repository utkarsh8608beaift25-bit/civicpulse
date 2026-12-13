import { Link } from "react-router-dom";
import styles from "./About.module.css";

const principles = [
  { number: "01", title: "Make reporting simple", text: "A useful civic platform should make it easier to explain a problem, not add another complicated process." },
  { number: "02", title: "Make local issues visible", text: "Clear reports help people understand what is happening around them and what deserves attention." },
  { number: "03", title: "Keep communities involved", text: "When people can follow issues and support one another, local improvement becomes a shared effort." },
];

const steps = [
  { number: "01", title: "Notice something", text: "Spot an issue on a street, in a public space, or somewhere in your neighbourhood." },
  { number: "02", title: "Share the details", text: "Add a clear description and location so the issue is easier to understand." },
  { number: "03", title: "Stay connected", text: "Keep track of your report and see what your community is bringing forward." },
];

function About() {
  return (
    <main className={styles.page}>
      <section className={styles.intro} aria-labelledby="about-title">
        <div className={styles.introCopy}>
          <p className={styles.eyebrow}><span /> THE STORY BEHIND CIVICPULSE</p>
          <h1 id="about-title">Better streets begin when someone speaks up.</h1>
          <p className={styles.lead}>CivicPulse gives people a clearer way to raise local concerns, follow community issues, and take part in making the places around them better.</p>
        </div>
        <div className={styles.identityPanel} aria-label="CivicPulse community illustration">
          <div className={styles.identityTop}><span className={styles.pulseDot} /> A COMMUNITY-LED APPROACH</div>
          <div className={styles.cityVisual} aria-hidden="true">
            <div className={styles.sunRing} />
            <div className={`${styles.building} ${styles.buildingOne}`}><i /><i /><i /></div>
            <div className={`${styles.building} ${styles.buildingTwo}`}><i /><i /><i /><i /></div>
            <div className={`${styles.building} ${styles.buildingThree}`}><i /><i /></div>
            <div className={styles.park}><span /><span /><span /></div>
            <div className={styles.street} />
            <div className={styles.mapPin}><span /></div>
            <div className={styles.mapPinAlt}><span /></div>
          </div>
          <div className={styles.identityBottom}>
            <div><strong>Local voices</strong><span>One shared community</span></div>
            <div className={styles.identityMark}>CP<span>•</span></div>
          </div>
        </div>
      </section>

      <section className={styles.mission}>
        <div className={styles.missionLabel}><span className={styles.sectionIndex}>01</span><span>OUR MISSION</span></div>
        <div className={styles.missionContent}>
          <h2>Small problems should never have to stay invisible.</h2>
          <p>From damaged footpaths to overflowing bins, everyday issues shape how a neighbourhood feels. CivicPulse is designed to bring those concerns into one clear, shared space, so people can report what they notice and stay aware of what matters nearby.</p>
        </div>
        <div className={styles.missionStamp}>BUILT AROUND<br /><strong>YOUR<br />NEIGHBOURHOOD</strong></div>
      </section>

      <section className={styles.principlesSection}>
        <div className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}><span /> WHAT GUIDES US</p><h2>Designed for the things<br /><em>that matter locally.</em></h2></div>
          <p className={styles.headingAside}>A good community platform should feel straightforward, useful, and open to everyone who wants to make a difference.</p>
        </div>
        <div className={styles.principles}>
          {principles.map((item, index) => (
            <article className={`${styles.principle} ${index === 1 ? styles.principleFeatured : ""}`} key={item.number}>
              <div className={styles.principleTop}><span>{item.number}</span><span className={styles.principleArrow}>↗</span></div>
              <div className={styles.principleIcon} aria-hidden="true">{["＋", "◎", "⌁"][index]}</div>
              <h3>{item.title}</h3><p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.processSection}>
        <div className={styles.processIntro}>
          <p className={styles.eyebrow}><span /> HOW CIVICPULSE WORKS</p>
          <h2>From noticing<br />to taking part.</h2>
          <p>Getting involved should feel natural. Here is how a local concern becomes part of the community conversation.</p>
        </div>
        <div className={styles.timeline}>
          {steps.map((step, index) => (
            <article className={styles.timelineStep} key={step.number}>
              <div className={styles.timelineMarker}><span>{step.number}</span><i /></div>
              <div className={styles.timelineText}><p>STEP {step.number}</p><h3>{step.title}</h3><span>{step.text}</span></div>
              {index < steps.length - 1 && <div className={styles.timelineConnector} />}
            </article>
          ))}
        </div>
      </section>

      <section className={styles.beliefs}>
        <div className={styles.beliefLead}>
          <p className={styles.eyebrow}><span /> WHAT WE BELIEVE</p>
          <h2>A better neighbourhood is a shared responsibility.</h2>
          <p>Progress is not only about big projects. It is also about noticing the small things, making them visible, and caring enough to speak up.</p>
        </div>
        <div className={styles.beliefQuote}>
          <span className={styles.quoteMark}>“</span>
          <blockquote>Every useful change starts with someone who decides a place can be better.</blockquote>
          <div className={styles.quoteRule}><span /> THE CIVICPULSE IDEA</div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.ctaPattern} aria-hidden="true" />
        <div className={styles.ctaCopy}><p className={styles.eyebrow}>YOUR COMMUNITY. YOUR VOICE.</p><h2>Have you noticed something<br />that could be better?</h2><p>Bring it to the community. A clearer picture starts with one report.</p></div>
        <Link className={styles.ctaButton} to="/report">Report an issue <span aria-hidden="true">↗</span></Link>
      </section>
    </main>
  );
}

export default About;
