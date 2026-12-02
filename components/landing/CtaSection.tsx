"use client";

import Arrow from "./Arrow";

export default function CtaSection() {
  return (
    <section className="cta-section" id="contact" data-reveal>
      <div className="cta-inner section-wrap"><div><span className="micro-label">BUILDKIT INNOVATION / LET’S BEGIN</span><h2>READY TO BUILD<br /><em>YOUR APP?</em></h2></div><button className="button button-white" type="button" onClick={() => window.dispatchEvent(new Event("buildkit:open-quote"))}>Get free quote <Arrow>→</Arrow></button><span className="cta-decoration" aria-hidden="true">◯</span></div>
    </section>
  );
}
