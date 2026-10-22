import { aboutFacts } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="alt" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div className="about-copy stagger">
          <div className="sec-head" style={{ marginBottom: 20 }}>
            <h2 id="about-title">About</h2>
          </div>
          <p>
            I&apos;m a software developer who works across the stack. My strongest ground is <strong>Java</strong>:
            object-oriented design, JDBC, Maven and MySQL. I pair it with a <strong>JavaScript front end</strong> in
            React and Next.js and a Node.js and Express back end.
          </p>
          <p>
            I turn requirements into working, maintainable applications, and I&apos;ve practised clean code through
            code reviews during my Java internship. My B.Tech in <strong>AI &amp; ML</strong> adds applied machine
            learning and data analytics, for example a content-based movie recommender in Python.
          </p>
          <p>
            I&apos;m looking for a software development role where I can contribute to production systems and grow
            alongside experienced engineers.
          </p>
        </div>
        <ul className="facts stagger" aria-label="Key facts">
          {aboutFacts.map((fact) => (
            <li key={fact.title}>
              <b>{fact.title}</b>
              <span>{fact.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
