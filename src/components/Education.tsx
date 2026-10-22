import { education, profile } from "@/data/profile";
import { journey } from "@/data/journey";
import { JourneyIcon } from "./Icons";

const academicHighlights = [
  { label: "Core Specialization", value: "Artificial Intelligence, Machine Learning & Algorithms" },
  { label: "Software Disciplines", value: "Object-Oriented Programming (Java), DBMS, Web Technologies" },
  { label: "Academic Performance", value: `CGPA ${education.cgpa} / 10.0` },
  { label: "Graduation Status", value: "Final Year Undergraduate (Class of 2026)" },
];

const researchPillars = [
  {
    title: "Applied AI & Recommendation Systems",
    description: "Built content-based recommendation systems in Python utilizing Scikit-learn, vector cosine similarity, and data analytics pipelines.",
  },
  {
    title: "Object-Oriented Enterprise Systems",
    description: "Engineered scalable, multi-threaded database systems leveraging Java OOP, JDBC connectivity, and MySQL schema optimizations.",
  },
  {
    title: "Full-Stack System Integration",
    description: "Bridged database persistence in MySQL with responsive Next.js interfaces and modular RESTful APIs during multiple internships.",
  },
];

export default function Education() {
  return (
    <section id="education" className="alt" aria-labelledby="edu-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="sec-eyebrow">
            <span className="sec-num">06</span>
            <span className="sec-line" aria-hidden="true" />
            <span className="sec-label">EDUCATION &amp; RESEARCH</span>
          </div>
          <h2 id="edu-title">
            Academic Foundation &amp; <span className="gradient-text">Research</span>.
          </h2>
          <p>
            Undergraduate engineering specialization in Artificial Intelligence &amp; Machine Learning, computing
            fundamentals, applied analytics, and continuous technical progression.
          </p>
        </div>

        <div className="edu-editorial stagger">
          <div className="edu-main-card">
            <div className="edu-badge-row">
              <span className="edu-degree-tag">BACHELOR OF TECHNOLOGY (B.TECH)</span>
              <span className="edu-year-badge">{education.years}</span>
            </div>
            <h3>{education.degree}</h3>
            <p className="inst">{education.institution}</p>
            <p className="edu-desc">
              Rigorous four-year engineering curriculum covering Data Structures &amp; Algorithms, Object-Oriented Software
              Development in Java, Database Management Systems (DBMS), Applied Machine Learning Pipelines, and Modern Web Systems.
            </p>
          </div>

          <div className="edu-metrics-grid">
            {academicHighlights.map((item) => (
              <div className="edu-metric-item" key={item.label}>
                <span className="m-title">{item.label}</span>
                <span className="m-detail">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Applied Engineering Focus & Milestones */}
        <div className="dev-grid" style={{ marginTop: 48 }}>
          <div>
            <h3 className="sub-h" style={{ marginTop: 0, marginBottom: 24 }}>
              Academic &amp; Career Milestones
            </h3>
            <ol className="journey" data-draw aria-label="Timeline of education, internships and certificates">
              {journey.map((item) => (
                <li key={`${item.time}-${item.text}`} data-type={item.type}>
                  <span className="jn">
                    <JourneyIcon type={item.type} />
                  </span>
                  <time>{item.time}</time>
                  <span className="jt">{item.text}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="dev-pillars stagger">
            <h3 className="sub-h" style={{ marginTop: 0, marginBottom: 24 }}>
              Research &amp; Engineering Focus
            </h3>
            {researchPillars.map((pillar) => (
              <div className="pillar-card" key={pillar.title}>
                <h4>{pillar.title}</h4>
                <p>{pillar.description}</p>
              </div>
            ))}
            <div className="pillar-cta">
              <a
                className="btn btn-secondary btn-sm"
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect on LinkedIn →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
