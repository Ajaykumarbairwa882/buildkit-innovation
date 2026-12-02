import { collaboration } from "./data";
import SectionTitle from "./SectionTitle";

export default function CollaborationSection() {
  return (
    <section className="collaboration-section section-wrap" data-reveal>
      <div className="testimonial-intro">
        <SectionTitle label="Working together">What to expect<br /><em>from the process.</em></SectionTitle>
        <p>Good collaboration needs clear decisions and regular feedback. Here’s how we keep projects moving.</p>
      </div>
      <div className="collaboration-list">{collaboration.map((item) => <article className="collaboration-item" key={item.number}><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.detail}</p></div><i>↗</i></article>)}</div>
    </section>
  );
}
