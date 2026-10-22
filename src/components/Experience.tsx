import { experience } from "@/data/experience";
import CertificateButton from "./CertificateButton";
import Chips from "./Chips";

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="exp-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2 id="exp-title">Experience</h2>
          <p>Three internships across Java development and web development.</p>
        </div>
        <div className="timeline" data-draw>
          {experience.map((role) => (
            <article className={`role reveal${role.current ? " current" : ""}`} key={role.id}>
              <div className="role-head">
                <div>
                  <h3>{role.position}</h3>
                  <p className="co">{role.company}</p>
                </div>
                <time dateTime={role.dateTime}>{role.period}</time>
              </div>
              <ul className="points">
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Chips items={role.technologies} label="Technologies" />
              {role.certificateId && (
                <p className="verify">
                  <CertificateButton id={role.certificateId}>View internship certificate</CertificateButton>
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
