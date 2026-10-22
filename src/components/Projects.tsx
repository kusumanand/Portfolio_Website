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
        <ol className="vflow">
          {project.preview.map((node) => (
            <li key={node.label}>
              <small>{node.label}</small>
              {node.value}
            </li>
          ))}
        </ol>
      </div>

      <div className="p-main">
        <div>
          <p className="p-tag">{project.tag}</p>
          <h3 id={titleId}>{project.title}</h3>
          <p className="p-line">{project.tagline}</p>
          <p className="p-desc">{project.description}</p>
          <Chips items={project.technologies} />
          <p className="contrib">
            <b>My contribution:</b> {project.contribution}
          </p>
          <div className="p-actions">
            <a
              className="btn btn-secondary btn-sm"
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code on GitHub (opens in a new tab)`}
            >
              <GitHubIcon />
              GitHub Repository
            </a>
            {project.liveUrl && (
              <a
                className="btn btn-primary btn-sm"
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demo (opens in a new tab)`}
              >
                Live Demo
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
            Read the case study
            <ChevronIcon />
          </summary>
          <div className="case-body">
            <div>
              <h4>Problem</h4>
              <p>{caseStudy.problem}</p>
            </div>
            <div>
              <h4>Solution</h4>
              <p>{caseStudy.solution}</p>
            </div>
            <div>
              <h4>Architecture</h4>
              <p>{caseStudy.architecture}</p>
            </div>
            <div>
              <h4>Key engineering work</h4>
              <p>{caseStudy.work}</p>
            </div>
            <div className="full">
              <h4>Outcome</h4>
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
          <h2 id="proj-title">Selected Projects</h2>
          <p>A deployed Next.js application, two Java and MySQL applications, and one applied machine learning project.</p>
        </div>
        <div className="projects">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
        <p className="more reveal">
          More of my code is on{" "}
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          .
        </p>
      </div>
    </section>
  );
}
