import { useEffect } from "react";
import Hero from "../components/home/Hero";
import WhyCivicPulse from "../components/home/WhyCivicPulse";
import HowItWorks from "../components/home/HowItWorks";
import IssueCategories from "../components/home/IssueCategories";
import CommunityStats from "../components/home/CommunityStats";
import EmergencySection from "../components/home/EmergencySection";

function Home() {
  useEffect(() => {
    const sections = document.querySelectorAll(".homeReveal");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      sections.forEach((section) => section.classList.add("show"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="homePage">
      <Hero
        title="A better city starts with being heard."
        description="Spot a local problem? Share it with your community, keep track of the response, and help make your neighbourhood a better place to live."
      />
      <div className="homeReveal"><CommunityStats /></div>
      <div className="homeReveal"><WhyCivicPulse /></div>
      <div className="homeReveal"><HowItWorks /></div>
      <div className="homeReveal"><IssueCategories /></div>
      <div className="homeReveal"><EmergencySection /></div>
    </div>
  );
}

export default Home;
