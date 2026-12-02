import { capabilitySpecs } from "./data";

export default function CapabilitiesSection() {
  return (
    <section className="capabilities-section section-wrap" id="capabilities" data-reveal>
      <div className="capabilities-card">
        <div className="capabilities-lead"><span>BUILDKIT / 01</span><b>OUR<br />CAPABILITIES</b><i>→</i></div>
        {capabilitySpecs.map(([label, value, detail]) => <div className="spec-column" key={label}><span>{label}</span><b>{value}</b><small>{detail}</small></div>)}
      </div>
    </section>
  );
}
