import Link from "next/link";
import type { Project } from "@/lib/data";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <p className="project-card__context">{project.context}</p>
      <h3 className="project-card__title">
        <Link href={`/projects#${project.slug}`}>{project.title}</Link>
      </h3>
      <p className="project-card__summary">{project.tagline}</p>
      <p className="project-card__highlight">{project.highlight}</p>

      <div className="tag-list project-card__tags">
        {project.stack.slice(0, 4).map((technology) => (
          <span key={technology} className="tag">
            {technology}
          </span>
        ))}
        {project.stack.length > 4 && (
          <span className="tag">+{project.stack.length - 4}</span>
        )}
      </div>

      <div className="project-card__links">
        <Link
          href={`/projects#${project.slug}`}
          className="project-link"
          aria-label={`Read the ${project.title} case study`}
        >
          Case study ↗
        </Link>
        {project.links.github && (
          <a
            href={project.links.github.href}
            className="project-link"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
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
      </div>
    </article>
  );
}
