import { trustItems } from "./data";

export default function TrustSection() {
  return (
    <section className="trust-section section-wrap" data-reveal>
      {trustItems.map(([icon, title, detail]) => <div className="trust-item" key={title}><span>{icon}</span><div><b>{title}</b><small>{detail}</small></div></div>)}
    </section>
  );
}
