import SectionHeading from "./section-heading";
import { education, skills } from "@/lib/data";

export default function SkillsSection() {
  return (
    <section id="skills" className="content-shell section-block">
      <SectionHeading eyebrow="SKILLS & EDUCATION" title="Tools I've worked with." />

      <div className="skills-layout">
        <div>
          {skills.map((group) => (
            <div key={group.group} className="skill-group">
              <h3 className="skill-label">{group.group}</h3>
              <p className="skill-items">{group.items.join(" · ")}</p>
            </div>
          ))}
        </div>

        <aside className="education-note">
          <p className="section-eyebrow">Education</p>
          <h3 className="entry-title">{education.institution}</h3>
          <p className="education-copy">{education.degree}</p>
          <p className="education-meta">
            {education.dates} · {education.location}
          </p>
          <p className="education-meta">CGPA: {education.cgpa}</p>
          <p className="education-copy">{education.description}</p>
        </aside>
      </div>
    </section>
  );
}
