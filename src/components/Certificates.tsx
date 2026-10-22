import { useMemo, useState } from "react";
import { certificates } from "@/data/certificates";
import { profile } from "@/data/profile";
import { vars } from "@/lib/css";
import type { CertificateType } from "@/types";
import CertificateButton from "./CertificateButton";

type Filter = "All" | CertificateType;

const FILTER_LABELS: Record<Filter, string> = {
  All: "All",
  Internship: "Internships",
  Certification: "Certifications",
};

export default function Certificates() {
  const [filter, setFilter] = useState<Filter>("All");

  const filters = useMemo<Filter[]>(() => {
    const types = new Set(certificates.map((c) => c.type));
    return ["All", ...(["Internship", "Certification"] as const).filter((t) => types.has(t))];
  }, []);

  const visible = certificates.filter((c) => filter === "All" || c.type === filter);

  return (
    <section id="certificates" className="alt" aria-labelledby="cert-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="sec-eyebrow">
            <span className="sec-num">05</span>
            <span className="sec-line" aria-hidden="true" />
            <span className="sec-label">VERIFIED CERTIFICATIONS</span>
          </div>
          <h2 id="cert-title">
            Certifications &amp; <span className="gradient-text">Credentials</span>.
          </h2>
          <p>
            Authenticated credentials across Java software engineering, web development, and artificial intelligence.
            Select any credential to open the full-resolution preview and verify original credentials.
          </p>
        </div>

        <div className="filters reveal" role="group" aria-label="Filter certificates">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              className="filter"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {FILTER_LABELS[f]}
            </button>
          ))}
        </div>

        <div className="cert-grid stagger" aria-live="polite">
          {visible.map((c, i) => (
            <article className="cert" key={c.id} style={vars({ "--i": i })}>
              <div className="thumb">
                <img
                  src={c.thumb.src}
                  width={c.thumb.width}
                  height={c.thumb.height}
                  alt={`${c.title} credential thumbnail`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="cert-top">
                <span className={`tag${c.type === "Internship" ? " internship" : ""}`}>
                  {c.type === "Internship" ? "Internship" : "Certification"}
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

        <p className="more reveal" style={{ marginTop: 32 }}>
          Certificates are also verifiable directly on{" "}
          <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
            LinkedIn Profile →
          </a>
        </p>
      </div>
    </section>
  );
}
