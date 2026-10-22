import { profile } from "@/data/profile";
import { ArrowIcon, DownloadIcon } from "./Icons";

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap c-grid">
        <div className="stagger">
          <div className="sec-eyebrow">
            <span className="sec-num">07</span>
            <span className="sec-line" aria-hidden="true" />
            <span className="sec-label">GET IN TOUCH</span>
          </div>
          <h2 id="contact-title" className="mask m-scroll">
            <span>
              Let&apos;s Build Something <br />
              <span className="gradient-text">Exceptional Together.</span>
            </span>
          </h2>
          <p className="sub">
            I am actively exploring entry-level and junior Software Developer, Full Stack Developer, and Java Developer
            positions. Whether you have an open role, an engineering challenge, or want to discuss a project, my inbox
            is always open.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" data-magnetic href={`mailto:${profile.email}`}>
              <span>Email Kusum Directly</span>
              <ArrowIcon />
            </a>
            <a className="btn btn-secondary" data-magnetic href={profile.resumeUrl} download>
              <span>Download Resume (PDF)</span>
              <DownloadIcon />
            </a>
          </div>
        </div>

        <div className="contact-panel stagger">
          <h3 className="panel-header">Contact &amp; Profiles</h3>
          <ul className="c-list">
            <li>
              <span>Email</span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>
              <span>Phone</span>
              <a href={profile.phoneHref}>{profile.phone}</a>
            </li>
            <li>
              <span>LinkedIn</span>
              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
                {profile.linkedinLabel} ↗
              </a>
            </li>
            <li>
              <span>GitHub</span>
              <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
                {profile.githubLabel} ↗
              </a>
            </li>
            <li>
              <span>Location</span>
              <em>{profile.location}</em>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
