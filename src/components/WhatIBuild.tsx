import { buildAreas } from "@/data/profile";

export default function WhatIBuild() {
  return (
    <section id="build" className="tight" aria-labelledby="build-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="sec-eyebrow">
            <span className="sec-num">01B</span>
            <span className="sec-line" aria-hidden="true" />
            <span className="sec-label">SPECIALIZED DOMAINS</span>
          </div>
          <h2 id="build-title">
            Architectural <span className="gradient-text">Focus Areas</span>
          </h2>
          <p>
            Key engineering domains where I apply structured software design, relational data modelling, and high-performance UI.
          </p>
        </div>
        <div className="build-grid stagger">
          {buildAreas.map((area, idx) => (
            <div className="build" key={area.title}>
              <div className="build-icon-num">0{idx + 1}</div>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
