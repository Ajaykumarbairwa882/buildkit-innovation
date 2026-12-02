"use client";

import { useState } from "react";
import type { KeyboardEvent } from "react";
import { technologyGroups } from "./data";
import SectionTitle from "./SectionTitle";

const categories = Object.keys(technologyGroups) as Array<keyof typeof technologyGroups>;

export default function TechnologySection() {
  const [activeCategory, setActiveCategory] = useState<keyof typeof technologyGroups>("Mobile");
  const activeTechnologies = technologyGroups[activeCategory];
  const activeIndex = categories.indexOf(activeCategory);

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % categories.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + categories.length) % categories.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = categories.length - 1;
    else return;

    event.preventDefault();
    setActiveCategory(categories[nextIndex]);
    document.getElementById(`technology-tab-${nextIndex}`)?.focus();
  }

  return (
    <section className="technology-section" data-reveal>
      <div className="section-wrap">
        <div className="tech-heading">
          <SectionTitle label="Technology">
            TECHNOLOGIES WE USE
            <br />
            <em>Build the product.</em>
          </SectionTitle>
          <span>SELECTED STACK</span>
        </div>
        <div className="tech-tabs" role="tablist" aria-label="Technology categories">
          {categories.map((category, index) => (
            <button
              key={category}
              id={`technology-tab-${index}`}
              type="button"
              role="tab"
              aria-controls="technology-panel"
              aria-selected={activeCategory === category}
              tabIndex={activeCategory === category ? 0 : -1}
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {category}
            </button>
          ))}
        </div>
        <div
          className="tech-grid"
          id="technology-panel"
          role="tabpanel"
          aria-labelledby={`technology-tab-${activeIndex}`}
          key={activeCategory}
        >
          {activeTechnologies.map((tech) => (
            <div className="tech-item" key={tech.name}>
              <span aria-hidden="true">{tech.mark}</span>
              <b>{tech.name}</b>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
