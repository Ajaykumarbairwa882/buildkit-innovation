import { services } from "./data";
import Image from "next/image";
import SectionTitle from "./SectionTitle";

function ServiceVisual({ index }: { index: number }) {
  const service = services[index];
  return (
    <div className={`service-visual service-visual-${index}`}>
      <Image
        src={service.image}
        alt={service.alt}
        fill
        sizes="(max-width: 760px) 50vw, 25vw"
      />
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section className="services-section" id="services" data-reveal>
      <div className="section-wrap">
        <div className="section-heading-row">
          <SectionTitle label="Services">
            Apps and software,
            <br />
            <em>built to do the job.</em>
          </SectionTitle>
          <p>
            We design, build and support mobile and web products. Bring us a
            goal; we’ll help define the right scope.
          </p>
        </div>
        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.title} data-reveal>
              <ServiceVisual index={index} />
              <div className="service-copy">
                <span className="micro-label">
                  SERVICE / {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <a
                  href="#contact"
                  aria-label={`Learn more about ${service.title}`}
                >
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
