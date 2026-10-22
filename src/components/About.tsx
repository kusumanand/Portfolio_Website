import { aboutFacts, buildAreas } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="alt" aria-labelledby="about-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="sec-eyebrow">
            <span className="sec-num">01</span>
            <span className="sec-line" aria-hidden="true" />
            <span className="sec-label">ABOUT ME</span>
          </div>
          <h2 id="about-title">
            Engineering with <span className="gradient-text">Intent</span> &amp; Rigor.
          </h2>
          <p>
            Background, software philosophy, and the practical principles that shape my approach to scalable software.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-copy stagger">
            <p>
              I am a software developer focused on architecting dependable applications across the stack. My strongest
              ground is <strong>Java enterprise programming</strong>: object-oriented design, JDBC, Maven, and MySQL
              relational database architecture.
            </p>
            <p>
              I pair this foundation with modern <strong>TypeScript and JavaScript frontends</strong> using React and Next.js,
              and backend services in Node.js and Express. Through three engineering internships, I have practiced clean
              code, defensive error handling, and structured code reviews.
            </p>
            <p>
              My B.Tech specialization in <strong>Artificial Intelligence &amp; Machine Learning</strong> gives me an edge
              in data preprocessing, applied analytics, and recommendation models. I am actively seeking a software
              engineering role where I can contribute to high-availability production code.
            </p>
          </div>

          <div className="about-panel stagger" aria-label="Key technical pillars">
            <h3 className="panel-header">Core Pillars</h3>
            <ul className="facts">
              {aboutFacts.map((fact) => (
                <li key={fact.title}>
                  <div className="fact-title-row">
                    <span className="fact-dot" aria-hidden="true" />
                    <b>{fact.title}</b>
                  </div>
                  <span>{fact.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Architectural Focus Areas */}
        <div className="about-focus-wrapper reveal">
          <h3 className="sub-h" style={{ marginTop: 44, marginBottom: 20 }}>
            Architectural Focus &amp; Domains
          </h3>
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
      </div>
    </section>
  );
}
