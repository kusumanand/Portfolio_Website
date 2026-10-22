import { useMemo, useState } from "react";
import { certificates } from "@/data/certificates";
import { journey } from "@/data/journey";
import { profile } from "@/data/profile";
import { vars } from "@/lib/css";
import type { CertificateType } from "@/types";
import CertificateButton from "./CertificateButton";
import { JourneyIcon } from "./Icons";

type Filter = "All" | CertificateType;

const FILTER_LABELS: Record<Filter, string> = {
  All: "All",
  Internship: "Internships",
  Certification: "Certifications",
};

export default function ProfessionalDevelopment() {
  const [filter, setFilter] = useState<Filter>("All");

  // Only offer filters that have real content.
  const filters = useMemo<Filter[]>(() => {
    const types = new Set(certificates.map((c) => c.type));
    return ["All", ...(["Internship", "Certification"] as const).filter((t) => types.has(t))];
  }, []);

  const visible = certificates.filter((c) => filter === "All" || c.type === filter);

  return (
    <section id="professional" className="alt" aria-labelledby="cert-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <h2 id="cert-title">Professional Development</h2>
          <p>
            Beyond building software, I keep developing my technical and professional skills through internships,
            certifications and structured training. Open any certificate to read the original document.
          </p>
        </div>

        <div className="filters reveal" role="group" aria-label="Filter certificates">
          {filters.map((f) => (
            <button key={f} type="button" className="filter" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {FILTER_LABELS[f]}
            </button>
          ))}
        </div>

        <div className="cert-grid stagger" aria-live="polite">
          {visible.map((c, i) => (
            <article className="cert" key={c.id} style={vars({ "--i": i })}>
              <div className="thumb">
                <img src={c.thumb.src} width={c.thumb.width} height={c.thumb.height} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="cert-top">
                <span className={`tag${c.type === "Internship" ? " internship" : ""}`}>
                  {c.type === "Internship" ? "Internship" : "Certificate"}
                </span>
                {c.date && <time>{c.date}</time>}
              </div>
              <h3>{c.title}</h3>
              <p className="org">{c.organization}</p>
              <p className="desc">{c.description}</p>
              <dl>
                {c.role && (
                  <div>
                    <dt>Role</dt>
                    <dd>{c.role}</dd>
                  </div>
                )}
                {c.duration && (
                  <div>
                    <dt>Duration</dt>
                    <dd>{c.duration}</dd>
                  </div>
                )}
                {c.certId && (
                  <div>
                    <dt>Certificate ID</dt>
                    <dd>{c.certId}</dd>
                  </div>
                )}
              </dl>
              <div className="chips">
                {c.skills.map((s) => (
                  <span className="chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>
              <div className="actions">
                <CertificateButton
                  id={c.id}
                  className="btn btn-secondary btn-sm"
                  label={`View certificate: ${c.title}, ${c.organization}`}
                >
                  View Certificate
                </CertificateButton>
              </div>
            </article>
          ))}
        </div>

        <h3 className="sub-h reveal">Professional journey</h3>
        <ol className="journey" data-draw aria-label="Timeline of education, internships and certificates">
          {journey.map((item) => (
            <li key={`${item.time}-${item.text}`} data-type={item.type}>
              <span className="jn">
                <JourneyIcon type={item.type} />
              </span>
              <time>{item.time}</time>
              <span className="jt">{item.text}</span>
            </li>
          ))}
        </ol>
        <p className="more reveal">
          <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
            View my professional journey on LinkedIn →
          </a>
        </p>
      </div>
    </section>
  );
}
