import { experience } from "@/data/experience";
import CertificateButton from "./CertificateButton";
import Chips from "./Chips";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="sec-eyebrow">
            <span className="sec-num">04</span>
            <span className="sec-line" aria-hidden="true" />
            <span className="sec-label">EXPERIENCE &amp; INTERNSHIPS</span>
          </div>
          <h2 id="exp-title">
            Industry Experience &amp; <span className="gradient-text">Internships</span>.
          </h2>
          <p>
            Three technical internships spanning Java enterprise development, frontend architecture, and web systems.
          </p>
        </div>

        <div className="timeline" data-draw>
          {experience.map((role) => (
            <article className={`role reveal${role.current ? " current" : ""}`} key={role.id}>
              <div className="role-head">
                <div>
                  <div className="role-badge-row">
                    <span className="role-company-badge">{role.company}</span>
                    {role.current && <span className="current-badge">Latest Internship</span>}
                  </div>
                  <h3>{role.position}</h3>
                </div>
                <time dateTime={role.dateTime} className="role-time-badge">{role.period}</time>
              </div>

              <ul className="points">
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <Chips items={role.technologies} label="Technologies" />

              {role.certificateId && (
                <div className="verify">
                  <CertificateButton id={role.certificateId} className="link-btn">
                    <span>View verified internship certificate →</span>
                  </CertificateButton>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
