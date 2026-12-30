import Link from "next/link";
import { featuredProjects, projects } from "@/lib/data";
import ProjectCard from "./project-card";
import SectionHeading from "./section-heading";

export default function ProjectsSection() {
  return (
    <section id="projects" className="content-shell section-block">
      <SectionHeading
        eyebrow={`SELECTED PROJECTS · ${featuredProjects.length} OF ${projects.length}`}
        title="Work built around real constraints."
        description="A few projects worth a closer look. Each has a direct case study, repository, and demo where available."
      />

      <div className="project-card-grid">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <div className="project-archive-link">
        <span>{projects.length} projects in the archive</span>
        <Link href="/projects" className="text-link">
          Browse all projects ↗
        </Link>
      </div>
    </section>
  );
}
