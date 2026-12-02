import Arrow from "./Arrow";
import PhoneMockup from "./PhoneMockup";

const features = [
  ["↗", "FAST DELIVERY", "MVP IN 8 WEEKS"],
  ["⌘", "CROSS-PLATFORM", "ANDROID + iOS"],
  ["◇", "SECURE CODE", "NDA PROTECTED"],
  ["◷", "24/7 SUPPORT", "POST-LAUNCH CARE"],
];

export default function HeroSection() {
  return (
    <section className="hero-section" id="home">
      <div className="mist-scene" aria-hidden="true"><div className="mist-planet" /><div className="mist-ring" /><div className="mist-stars" /></div>
      <div className="section-wrap hero-inner">
        <div className="hero-copy">
          <span className="micro-label"><i /> APP DEVELOPMENT COMPANY</span>
          <h1>BUILT TO<br /><em>SCALE.</em></h1>
          <p>Custom Android, iOS &amp; Flutter apps engineered for performance, security and growth.</p>
          <a className="button button-dark" href="#contact">Start project <Arrow>→</Arrow></a>
          <div className="hero-features">
            {features.map(([icon, label, detail]) => <div className="hero-feature" key={label}><span>{icon}</span><div><b>{label}</b><small>{detail}</small></div></div>)}
          </div>
        </div>
        <div className="hero-phone">
          <div className="hud-circle hud-one" /><div className="hud-circle hud-two" /><div className="dot-grid" />
          <PhoneMockup /><span className="phone-caption">FIG. 01 — PRODUCT IN MOTION</span>
        </div>
      </div>
      <div className="hero-bottom section-wrap"><span>INNOVATE. BUILD. SCALE.</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>
  );
}
