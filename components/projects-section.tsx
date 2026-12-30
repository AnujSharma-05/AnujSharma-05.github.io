import SectionHeading from "./section-heading";
import { projects } from "@/lib/data";

export default function ProjectsSection() {
  return (
    <section id="projects" className="content-shell section-block">
      <SectionHeading
        eyebrow="PROJECTS"
        title="A few things I've built."
        description="The useful details: what was hard, what I tried, and what the results actually showed."
      />

      <div>
        {projects.map((project) => (
          <article key={project.slug} className="project-entry">
            <div className="project-header">
              <div>
                <h3 className="project-title">{project.title}</h3>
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
                    Demo video ↗
                  </a>
                )}
              </div>
            </div>

            <div className="project-grid">
              <div>
                <p className="project-caption">Problem</p>
                <p className="project-copy">{project.problem}</p>

                <p className="project-caption mt-5">Approach</p>
                <ul className="item-list">
                  {project.approach.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="project-caption">Outcome</p>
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
              {project.stack.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
