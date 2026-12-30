import SectionHeading from "./section-heading";
import { experience } from "@/lib/data";

export default function ExperienceSection() {
  return (
    <section id="experience" className="content-shell section-block">
      <SectionHeading
        eyebrow="EXPERIENCE"
        title="Where I've worked"
        description="AI infrastructure, backend systems, and early product work."
      />

      <div>
        {experience.map((job) => (
          <article key={job.org} className="job-entry">
            <div>
              <p className="job-date">{job.dates}</p>
              <p className="job-location">{job.location}</p>
            </div>
            <div>
              <div>
                <h3 className="text-lg font-semibold text-foreground">{job.role}</h3>
                <p className="job-org">{job.org}</p>
              </div>

              <p className="job-summary">{job.summary}</p>

              <ul className="item-list">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <div className="tag-list">
                {job.stack.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
