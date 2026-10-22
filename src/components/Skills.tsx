import { useState } from "react";
import { ecoButtons, ecosystems, flow, skillGroups } from "@/data/skills";
import { vars } from "@/lib/css";
import type { EcoKey } from "@/types";

export default function Skills() {
  const [hovered, setHovered] = useState<EcoKey | null>(null);
  const [pinned, setPinned] = useState<EcoKey | null>(null);
  const active = hovered ?? pinned;
  const lit = active ? new Set(ecosystems[active]) : null;

  const chip = (item: string) => (
    <span className={`chip${lit?.has(item) ? " lit" : ""}`} key={item}>
      {item}
    </span>
  );
  const hasLit = (items: string[]) => (lit && items.some((i) => lit.has(i)) ? " has-lit" : "");

  const hoverProps = (key: EcoKey) => ({
    onMouseEnter: () => setHovered(key),
    onMouseLeave: () => setHovered(null),
  });

  return (
    <section id="skills" aria-labelledby="skills-title" data-eco={active ?? undefined}>
      <div className="wrap">
        <div className="sec-head reveal">
          <h2 id="skills-title">Technical Expertise</h2>
          <p>Technologies from my coursework, internships and projects, grouped by where they sit in an application.</p>
        </div>

        <div className="eco reveal" role="group" aria-label="Highlight related technologies">
          <span className="eco-label">Explore by focus</span>
          {ecoButtons.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              className="filter"
              aria-pressed={pinned === key}
              onMouseEnter={() => setHovered(key)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(key)}
              onBlur={() => setHovered(null)}
              onClick={() => setPinned((p) => (p === key ? null : key))}
            >
              {label}
            </button>
          ))}
        </div>

        <h3 className="sub-h flow-h reveal">Full stack development</h3>
        <ol className="flow stagger" aria-label="Full stack technologies from front end to API" {...hoverProps("fullstack")}>
          {flow.map((step, i) => (
            <li className={`step${hasLit(step.items)}`} key={step.title} style={vars({ "--i": i })}>
              <h4>{step.title}</h4>
              <div className="chips">{step.items.map(chip)}</div>
            </li>
          ))}
        </ol>

        <div className="skill-grid stagger">
          {skillGroups.map((group, i) => (
            <div
              className={`skill-card${group.emphasis ? " emph" : ""}${hasLit(group.items)}`}
              key={group.id}
              style={vars({ "--i": i })}
              {...(group.eco ? hoverProps(group.eco) : {})}
            >
              <h3>{group.title}</h3>
              <div className="chips">{group.items.map(chip)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
