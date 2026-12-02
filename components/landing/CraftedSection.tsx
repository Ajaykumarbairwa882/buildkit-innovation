"use client";

import { useState } from "react";
import Image from "next/image";

const galleryItems = [
  {
    overview: "/images/crafted-dashboard.jpg",
    overviewAlt: "Laptop and phone displaying a modern product dashboard",
    app: "/images/crafted-mobile.jpg",
    appAlt: "Hand holding a clean smartphone mockup for an app preview",
    label: "WEB + MOBILE PRODUCT",
  },
  {
    overview: "/images/service-ai.jpg",
    overviewAlt: "AI processor representing an intelligent product",
    app: "/images/service-ios.jpg",
    appAlt: "iPhone representing a polished app experience",
    label: "AI + IOS EXPERIENCE",
  },
  {
    overview: "/images/service-cloud.jpg",
    overviewAlt: "Cloud server infrastructure behind a growing product",
    app: "/images/service-crossplatform.jpg",
    appAlt: "Laptop and tablet representing a cross-platform product",
    label: "CLOUD + CROSS-PLATFORM",
  },
];

export default function CraftedSection() {
  const [gallery, setGallery] = useState(0);
  const activeGallery = galleryItems[gallery];

  function moveGallery(direction: number) {
    setGallery((current) => (current + direction + 3) % 3);
  }

  return (
    <section className="crafted-section" data-reveal>
      <div className="crafted-panel">
        <span className="micro-label">Engineering standards</span>
        <h2>CRAFTED FOR<br /><em>GROWTH.</em></h2>
        <p>Good foundations make it easier to ship, maintain and extend a product after launch.</p>
        <ul><li>✓ <span>Readable, maintainable code</span></li><li>✓ <span>Interfaces reviewed across devices</span></li><li>✓ <span>Security considered from the start</span></li><li>✓ <span>Store submission support</span></li></ul>
        <span className="panel-index">BUILDKIT / ENGINEERING</span>
      </div>
      <div className="gallery-side">
        <div className="gallery-stage">
          <div className={`gallery-mock gallery-back gallery-shift-${gallery}`}><div className="gallery-screen gallery-screen-a"><Image className="gallery-card-photo" src={activeGallery.overview} alt={activeGallery.overviewAlt} fill sizes="(max-width: 760px) 45vw, 265px" /><span>PRODUCT / 0{gallery + 1}</span><b>Project<br />overview.</b><i>◈</i></div></div>
          <div className={`gallery-mock gallery-front gallery-shift-${gallery}`}><div className="gallery-screen gallery-screen-b"><Image className="gallery-card-photo" src={activeGallery.app} alt={activeGallery.appAlt} fill sizes="(max-width: 760px) 45vw, 265px" /><span>APP / PREVIEW</span><b>Designed for<br />daily use.</b><i>↗</i></div></div>
          <span className="gallery-label">{activeGallery.label} / {gallery + 1} OF 3</span>
        </div>
        <div className="gallery-controls"><button aria-label="Previous gallery image" onClick={() => moveGallery(-1)}>←</button><button aria-label="Next gallery image" onClick={() => moveGallery(1)}>→</button></div>
      </div>
    </section>
  );
}
