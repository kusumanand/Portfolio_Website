import { journey } from "@/data/journey";
import { profile } from "@/data/profile";
import { JourneyIcon } from "./Icons";

const growthPillars = [
  {
    title: "Code Reviews & Clean Architecture",
    description: "Practiced rigorous code reviews, SOLID object-oriented principles, and modular design during industry internships.",
  },
  {
    title: "Full-Stack System Thinking",
    description: "Bridging database persistence in MySQL with responsive Next.js interfaces and robust REST APIs.",
  },
  {
    title: "Continuous Upskilling",
    description: "Actively exploring modern cloud deployments, automated testing, and AI/ML data integration.",
  },
];

export default function ProfessionalDevelopment() {
  return (
    <section id="professional" aria-labelledby="dev-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="sec-eyebrow">
            <span className="sec-num">04</span>
            <span className="sec-line" aria-hidden="true" />
            <span className="sec-label">PROFESSIONAL DEVELOPMENT</span>
          </div>
          <h2 id="dev-title">
            Engineering Milestones &amp; <span className="gradient-text">Growth</span>
          </h2>
          <p>
            A progressive roadmap combining academic specialization in AI &amp; Machine Learning with hands-on
            software engineering internships and credentialed technical training.
          </p>
        </div>

        <div className="dev-grid">
          <div>
            <h3 className="sub-h" style={{ marginTop: 0, marginBottom: 24 }}>
              Timeline &amp; Career Progression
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
              Core Engineering Focus
            </h3>
            {growthPillars.map((pillar) => (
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
                View Full Journey on LinkedIn →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
