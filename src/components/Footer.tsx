import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer">
      <div className="wrap footer-container reveal">
        {/* Main Footer Grid: 4 Structured Columns */}
        <div className="footer-grid">
          {/* Column 1: Brand & Profile Summary */}
          <div className="footer-col footer-col-brand">
            <a href="#home" className="footer-brand" aria-label={`${profile.name}, home`}>
              <div className="monogram" aria-hidden="true">
                <span>KA</span>
              </div>
              <div className="footer-brand-text">
                <span className="footer-brand-name">{profile.name}</span>
                <span className="footer-brand-role">Software Developer</span>
              </div>
            </a>
            <p className="footer-bio">
              Software developer specializing in Java enterprise systems, full-stack web applications,
              and relational database architecture.
            </p>
            <div className="footer-status">
              <span className="status-dot" aria-hidden="true" />
              <span>Available for Software Engineering roles</span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Navigation</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Me</a></li>
              <li><a href="#skills">Technical Skills</a></li>
              <li><a href="#projects">Featured Projects</a></li>
              <li><a href="#experience">Industry Experience</a></li>
              <li><a href="#certificates">Certifications</a></li>
              <li><a href="#education">Education &amp; Research</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Column 3: Featured Projects */}
          <div className="footer-col">
            <h4 className="footer-heading">Featured Systems</h4>
            <ul className="footer-links">
              {projects.slice(0, 5).map((p) => (
                <li key={p.id}>
                  <a href="#projects">
                    <span>{p.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect & Contact */}
          <div className="footer-col">
            <h4 className="footer-heading">Connect &amp; Profiles</h4>
            <ul className="footer-links">
              <li>
                <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`}>
                  {profile.email} ↗
                </a>
              </li>
              <li>
                <a href={profile.resumeUrl} download className="footer-link-highlight">
                  Download Resume (PDF) ↓
                </a>
              </li>
              <li>
                <a href={profile.phoneHref}>
                  {profile.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Sub-bar */}
        <div className="footer-bottom">
          <p className="copy">
            © 2026 {profile.name}. All rights reserved. Built with React &amp; TypeScript.
          </p>
          <div className="footer-bottom-actions">
            <span className="footer-location">{profile.location}</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="footer-back-top"
              aria-label="Back to top of page"
            >
              <span>Back to Top</span>
              <span className="footer-top-arrow" aria-hidden="true">↑</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
