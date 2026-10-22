import { education } from "@/data/profile";

export default function Education() {
  return (
    <section id="education" aria-labelledby="edu-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2 id="edu-title">Education</h2>
        </div>
        <div className="edu stagger">
          <div>
            <h3>{education.degree}</h3>
            <p className="inst">{education.institution}</p>
          </div>
          <p className="edu-meta">
            <span>
              <b>{education.years}</b>
            </span>
            <span>
              CGPA <b>{education.cgpa}</b>
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
