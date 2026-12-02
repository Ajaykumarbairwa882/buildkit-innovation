import PhoneMockup from "./PhoneMockup";

const stats = [
  ["[150+]", "Apps Delivered"],
  ["[100+]", "Happy Clients"],
  ["[5+]", "Years Experience"],
  ["[98%]", "Client Retention"],
];

const deliveryPoints = [
  "Agile Development",
  "Transparent Pricing",
  "On-time Delivery",
  "Post-launch Support",
];

export default function AppHighlightSection() {
  return (
    <section className="highlight-band" id="about" data-reveal>
      <div className="section-wrap highlight-section">
        <div className="highlight-copy">
          <span className="micro-label">WHO WE ARE</span>
          <h2>
            WE BUILD APPS THAT
            <br />
            <em>SCALE</em>
          </h2>
          <i className="highlight-underline" />
          <p>
            BuildKit Innovation is a full-cycle mobile app &amp; software
            development company. From idea to launch, our team of designers and
            engineers turns your vision into secure, fast and beautiful digital
            products.
          </p>
          <ul className="highlight-points">
            {deliveryPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <div className="highlight-stats">
            {stats.map(([value, label]) => (
              <div className="highlight-stat" key={label}>
                <b>{value}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div
          className="highlight-visual"
          aria-label="BuildKit mobile app interface mockup"
        >
          <span className="highlight-corner" />
          <div className="hud-circle highlight-ring-one" />
          <div className="hud-circle highlight-ring-two" />
          <div className="dot-grid highlight-dots" />
          <PhoneMockup compact />
          <span className="highlight-axis">BUILDKIT / MOBILE PRODUCT</span>
        </div>
      </div>
    </section>
  );
}
