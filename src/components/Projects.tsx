import { projects } from "@/data/projects";
import type { Project } from "@/types";
import { profile } from "@/data/profile";
import Chips from "./Chips";
import { ChevronIcon, ExternalIcon, GitHubIcon } from "./Icons";

function ProjectCard({ project }: { project: Project }) {
  const titleId = `${project.id}-title`;
  const { caseStudy, spotlight } = project;

  return (
    <article className={`project${project.featured ? " featured" : ""} reveal`} aria-labelledby={titleId}>
      <div className="viz" aria-hidden="true">
        <div className="viz-header">
          <span className="viz-badge">{project.tag}</span>
          <span className="viz-system-tag">SYSTEM // {project.id.toUpperCase()}</span>
        </div>
        <ol className="vflow">
          {project.preview.map((node) => (
            <li key={node.label}>
              <small>{node.label}</small>
              <span>{node.value}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="p-main">
        <div>
          <div className="p-badge-row">
            <span className="p-tag">{project.tag}</span>
            {project.featured && <span className="p-featured-badge">FLAGSHIP</span>}
          </div>
          <h3 id={titleId}>{project.title}</h3>
          <p className="p-line">{project.tagline}</p>
          <p className="p-desc">{project.description}</p>
          <Chips items={project.technologies} />
          <p className="contrib">
            <b>My contribution:</b> {project.contribution}
          </p>
          <div className="p-actions">
            {project.githubUrl && (
              <a
                className="btn btn-secondary btn-sm"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code on GitHub (opens in a new tab)`}
              >
                <GitHubIcon />
                <span>GitHub Repository</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                className="btn btn-primary btn-sm"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo (opens in a new tab)`}
              >
                <span>Live Demo</span>
                <ExternalIcon />
              </a>
            )}
          </div>
        </div>
        <div className="p-side">
          <h4>Technical highlights</h4>
          <ul>
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      </div>

      {spotlight && (
        <div className="spot stagger" aria-label={`${project.title} case study`}>
          {spotlight.map((step) => (
            <div className="spot-step" key={step.title}>
              <h4>{step.title}</h4>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      )}

      {caseStudy && (
        <details className="case">
          <summary>
            <span>Read Architecture Case Study</span>
            <ChevronIcon />
          </summary>
          <div className="case-body">
            <div>
              <h4>Problem Statement</h4>
              <p>{caseStudy.problem}</p>
            </div>
            <div>
              <h4>Architectural Solution</h4>
              <p>{caseStudy.solution}</p>
            </div>
            <div>
              <h4>Core Architecture</h4>
              <p>{caseStudy.architecture}</p>
            </div>
            <div>
              <h4>Key Engineering Work</h4>
              <p>{caseStudy.work}</p>
            </div>
            <div className="full">
              <h4>System Outcome</h4>
              <p>{caseStudy.outcome}</p>
            </div>
          </div>
        </details>
      )}
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="dark" aria-labelledby="proj-title">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="sec-eyebrow">
            <span className="sec-num">03</span>
            <span className="sec-line" aria-hidden="true" />
            <span className="sec-label">FEATURED PROJECTS</span>
          </div>
          <h2 id="proj-title">
            Selected Work &amp; <span className="gradient-text">Architectures</span>.
          </h2>
          <p>
            Production web applications, multi-tenant SaaS, and database-backed Java systems with documented architecture case studies.
          </p>
        </div>
        <div className="projects">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
        <p className="more reveal">
          More repositories and experiments are available on{" "}
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub Profile →
          </a>
        </p>
      </div>
    </section>
  );
}
