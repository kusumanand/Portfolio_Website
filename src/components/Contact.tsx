import { profile } from "@/data/profile";
import { ArrowIcon, DownloadIcon } from "./Icons";

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap c-grid">
        <div className="stagger">
          <h2 id="contact-title" className="mask m-scroll">
            <span>Let&apos;s build something meaningful.</span>
          </h2>
          <p className="sub">
            I&apos;m open to conversations with recruiters, hiring managers, founders and engineering teams. The
            quickest way to reach me is by email.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" data-magnetic href={`mailto:${profile.email}`}>
              Email me
              <ArrowIcon />
            </a>
            <a className="btn btn-primary" data-magnetic href={profile.resumeUrl} download>
              Download Resume
              <DownloadIcon />
            </a>
          </div>
        </div>
        <ul className="c-list stagger">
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
              {profile.linkedinLabel}
            </a>
          </li>
          <li>
            <span>GitHub</span>
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
              {profile.githubLabel}
            </a>
          </li>
          <li>
            <span>Location</span>
            <em>{profile.location}</em>
          </li>
        </ul>
      </div>
    </section>
  );
}
