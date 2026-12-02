import { processSteps } from "./data";
import Image from "next/image";
import SectionTitle from "./SectionTitle";

export default function ProcessSection() {
  return (
    <section className="process-section" data-reveal>
      <div className="section-wrap">
        <div className="process-heading">
          <SectionTitle label="How we work">
            Development
            <br />
            <em>process.</em>
          </SectionTitle>
          <p>A straightforward path to launch.</p>
        </div>
        <div className="process-track">
          {processSteps.map((step, index) => (
            <article className="process-card" key={step.title}>
              <div className="process-card-visual">
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  sizes="(max-width: 760px) 100vw, 33vw"
                />
                <span className="process-card-number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="process-card-copy">
                <span className="process-card-meta">
                  STEP {String(index + 1).padStart(2, "0")} <i>·</i>{" "}
                  {step.duration}
                </span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
