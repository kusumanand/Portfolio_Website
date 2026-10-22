import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { vars } from "@/lib/css";
import { ArrowIcon, DownloadIcon } from "./Icons";

const ROLES = ["Full Stack Developer", "Java Developer"] as const;

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setRoleIndex((i) => (i + 1) % ROLES.length);
        setIsFading(false);
      }, 260);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <i className="grid" />
        <i className="glow glow-1" />
        <i className="glow glow-2" />
        <i className="glow glow-3" />
      </div>

      <div className="wrap hero-grid">
        {/* Left Column: Typography & Action */}
        <div className="hero-content">
          <div className="eyebrow-row h-in" style={vars({ "--d": "0s" })}>
            <div className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>Available for Software Developer Roles</span>
            </div>
            <span className="eyebrow-sep" aria-hidden="true">/</span>
            <span className="eyebrow-label">BHOPAL, INDIA</span>
          </div>

          <h1 id="hero-title" className="hero-heading h-in" style={vars({ "--d": ".1s" })}>
            Software Developer specializing in{" "}
            <span className="gradient-text">Java &amp; Full-Stack</span> systems.
          </h1>

          <div className="hero-roles-bar h-in" style={vars({ "--d": ".2s" })}>
            <div className="role-rotator" aria-label={`Current focus: ${ROLES[roleIndex]}`}>
              <span className={`role-rotate-text ${isFading ? "fade-out" : "fade-in"}`}>
                {ROLES[roleIndex]}
              </span>
            </div>
            <span className="role-bar-divider" aria-hidden="true">|</span>
            <span className="role-subtext">Java, React, Next.js &amp; Relational Databases</span>
          </div>

          <p className="lead h-in" style={vars({ "--d": ".3s" })}>
            Hi, I&apos;m <strong>{profile.name}</strong>. I design and build dependable, performant web applications and
            database-backed software. My core spans <strong>Java enterprise programming (OOP, JDBC, MySQL)</strong> and
            modern full-stack web applications with <strong>React, Next.js, and Node.js REST APIs</strong>. Supported by
            three engineering internships and a B.Tech in <strong>AI &amp; ML</strong>.
          </p>

          <div className="cta-row h-in" style={vars({ "--d": ".4s" })}>
            <a className="btn btn-primary" data-magnetic href="#projects">
              <span>View Selected Work</span>
              <ArrowIcon />
            </a>
            <a className="btn btn-secondary" data-magnetic href={profile.resumeUrl} download>
              <span>Download Resume</span>
              <DownloadIcon />
            </a>
            <a className="btn btn-secondary" data-magnetic href="#contact">
              <span>Contact Me</span>
              <ArrowIcon />
            </a>
          </div>

          <div className="social-row h-in" style={vars({ "--d": ".48s" })}>
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href={`mailto:${profile.email}`}>
              Email Direct ↗
            </a>
          </div>
        </div>

        {/* Right Column: Personal Photograph */}
        <aside
          className="hero-photo-wrapper h-in"
          style={vars({ "--d": ".25s" })}
          aria-label="Profile portrait of Kusum Anand"
        >
          <div className="hero-photo-card">
            <div className="hero-photo-img-wrap">
              <img
                src="/assets/img/kusum-anand.jpg"
                alt="Kusum Anand - Software Developer"
                className="hero-photo-img"
                width="480"
                height="480"
                loading="eager"
              />
              <div className="hero-photo-overlay" aria-hidden="true" />
            </div>
            <div className="hero-photo-caption">
              <div className="hero-photo-meta">
                <span className="hero-photo-name">{profile.name}</span>
                <span className="hero-photo-role">Full Stack &amp; Java Developer</span>
              </div>
              <span className="hero-photo-tag">B.Tech AI &amp; ML</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
