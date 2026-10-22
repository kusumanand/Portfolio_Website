import { buildAreas } from "@/data/profile";

export default function WhatIBuild() {
  return (
    <section id="build" className="tight" aria-labelledby="build-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2 id="build-title">What I build</h2>
        </div>
        <div className="build-grid stagger">
          {buildAreas.map((area) => (
            <div className="build" key={area.title}>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
