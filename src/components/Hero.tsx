import { glance, profile } from "@/data/profile";
import { vars } from "@/lib/css";
import { ArrowIcon, DownloadIcon } from "./Icons";

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <i className="grid" />
        <i className="glow" />
      </div>
      <div className="wrap hero-grid">
        <div>
          <p className="eyebrow h-in" style={vars({ "--d": "0s" })}>
            SOFTWARE DEVELOPER
          </p>
          <h1 id="hero-title" className="mask">
            <span>{profile.name}</span>
          </h1>
          <p className="roles h-in" style={vars({ "--d": ".22s" })}>
            {profile.roles}
          </p>
          <p className="lead h-in" style={vars({ "--d": ".32s" })}>
            I build reliable web applications and database-backed software. My work spans{" "}
            <strong>Java with OOP, JDBC and MySQL</strong>, a <strong>React and Next.js front end</strong>, and Node.js
            and Express back ends. I also apply machine learning and data analytics, and I&apos;ve completed three
            internships in web and Java development.
          </p>
          <div className="cta-row h-in" style={vars({ "--d": ".42s" })}>
            <a className="btn btn-primary" data-magnetic href="#projects">
              View Projects
              <ArrowIcon />
            </a>
            <a className="btn btn-secondary" data-magnetic href={profile.resumeUrl} download>
              Download Resume
              <DownloadIcon />
            </a>
            <a className="btn btn-secondary" data-magnetic href="#contact">
              Let&apos;s Connect
              <ArrowIcon />
            </a>
          </div>
          <div className="social-row h-in" style={vars({ "--d": ".52s" })}>
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`}>Email</a>
          </div>
        </div>

        <aside className="glance h-in" style={vars({ "--d": ".32s" })} aria-label="Profile at a glance">
          <div className="glance-top">
            <b>{profile.name}</b>
            <span>{profile.location}</span>
          </div>
          <dl>
            {glance.map((row) => (
              <div className="row" key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
            <div className="row">
              <dt>Contact</dt>
              <dd>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
