"use client";

import { useState } from "react";
import { projects } from "./data";
import SectionTitle from "./SectionTitle";

const filters = ["All", "Mobile", "Web", "AI"];

export default function PortfolioSection() {
  const [filter, setFilter] = useState("All");
  const filteredProjects = projects.filter((project) => filter === "All" || project.type === filter);

  return (
    <section className="portfolio-section section-wrap" id="portfolio" data-reveal>
      <div className="section-heading-row">
        <SectionTitle label="Product explorations">Example product<br /><em>directions.</em></SectionTitle>
        <div className="portfolio-filters">{filters.map((item) => <button className={filter === item ? "active" : ""} onClick={() => setFilter(item)} key={item}>{item}</button>)}</div>
      </div>
      <p className="portfolio-note">Concept studies to show the kinds of products we can build. These are not client case studies.</p>
      <div className="project-grid">{filteredProjects.map((project, index) => <article className="project-card" key={project.title} data-reveal>
        <div className={`project-art ${project.skin}`}><span className="project-number">CONCEPT / 0{index + 1}</span><div className="project-object">{project.glyph}</div><span className="project-open">DISCUSS A SIMILAR PRODUCT ↗</span></div>
        <div className="project-caption"><div><h3>{project.title}</h3><p>{project.desc}</p></div><span>{project.type.toUpperCase()}</span></div>
      </article>)}</div>
    </section>
  );
}
