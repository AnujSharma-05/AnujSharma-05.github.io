import type { Project } from "@/lib/data";

export default function ProjectCaseStudy({
  project,
}: {
  project: Project;
}) {
  return (
    <article
      id={project.slug}
      className="project-entry project-case-study"
      aria-labelledby={`${project.slug}-title`}
    >
      <div className="project-header">
        <div className="project-case-study__heading">
          <p className="project-caption">{project.context}</p>
          <h2 id={`${project.slug}-title`} className="project-title">
            {project.title}
          </h2>
          <p className="project-tagline">{project.tagline}</p>
        </div>

        <div className="project-links">
          {project.links.github && (
            <a
              href={project.links.github.href}
              className="project-link"
              target="_blank"
              rel="noreferrer"
            >
              Repository ↗
            </a>
          )}
          {project.links.demo && (
            <a
              href={project.links.demo.href}
              className="project-link"
              target="_blank"
              rel="noreferrer"
            >
              Demo ↗
            </a>
          )}
          {project.links.screenshots?.map((screenshot) => (
            <a
              key={screenshot.href}
              href={screenshot.href}
              className="project-link"
              target="_blank"
              rel="noreferrer"
            >
              {screenshot.label} ↗
            </a>
          ))}
        </div>
      </div>

      <div className="project-problem">
        <p className="project-caption">Problem</p>
        <p className="project-copy">{project.problem}</p>
      </div>

      <p className="project-highlight">
        <span className="project-highlight__label">Engineering detail</span>
        {project.highlight}
      </p>

      <div className="project-grid">
        <div>
          <p className="project-caption">Approach</p>
          <ul className="item-list">
            {project.approach.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>

        <div>
          <p className="project-caption">Outcomes &amp; limits</p>
          <ul className="item-list">
            {project.outcome.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>

          {project.flow && (
            <div className="project-flow">
              <p className="project-caption">{project.flowLabel}</p>
              <p>{project.flow}</p>
            </div>
          )}
        </div>
      </div>

      <div className="tag-list">
        {project.stack.map((technology) => (
          <span key={technology} className="tag">
            {technology}
          </span>
        ))}
      </div>
    </article>
  );
}
