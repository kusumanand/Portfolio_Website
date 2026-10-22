import { skillCategories } from "@/data/skills";
import { vars } from "@/lib/css";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="sec-eyebrow">
            <span className="sec-num">02</span>
            <span className="sec-line" aria-hidden="true" />
            <span className="sec-label">TECHNICAL EXPERTISE</span>
          </div>
          <h2 id="skills-title">
            Technical Skills &amp; <span className="gradient-text">Core Competencies</span>.
          </h2>
          <p>
            A categorized overview of programming languages, frontend frameworks, backend architecture, database systems,
            and developer tooling.
          </p>
        </div>

        <div className="skill-cat-grid stagger">
          {skillCategories.map((cat, i) => (
            <div className="skill-cat-card" key={cat.id} style={vars({ "--i": i })}>
              <div className="skill-cat-header">
                <span className="skill-cat-badge">{cat.badge}</span>
                <h3>{cat.category}</h3>
              </div>
              <p className="skill-cat-desc">{cat.description}</p>
              <div className="chips">
                {cat.skills.map((skill) => (
                  <span className="chip" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
