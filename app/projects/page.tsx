import type { Metadata } from "next";
import ProjectCaseStudy from "@/components/project-case-study";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects | Anuj Sharma",
  description:
    "Engineering case studies spanning retrieval systems, real-time backends, computer vision, and geospatial tools.",
};

export default function ProjectsPage() {
  return (
    <div className="content-shell project-archive">
      <header className="project-archive__header">
        <p className="eyebrow">PROJECT ARCHIVE · {projects.length} BUILDS</p>
        <h1 className="project-archive__title">Projects, in context.</h1>
        <p className="project-archive__description">
          A closer look at the constraints, implementation choices, and results
          behind each project. Team contributions and technical limitations are
          called out where they matter.
        </p>
      </header>

      <nav className="project-index" aria-label="Jump to a project">
        <p className="project-index__label">On this page</p>
        <div className="project-index__links">
          {projects.map((project) => (
            <a key={project.slug} href={`#${project.slug}`}>
              {project.title}
            </a>
          ))}
        </div>
      </nav>

      <div className="project-archive__entries">
        {projects.map((project) => (
          <ProjectCaseStudy key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
