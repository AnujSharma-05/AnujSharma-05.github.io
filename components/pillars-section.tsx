import { pillars } from "@/lib/data";
import SectionHeading from "./section-heading";

export default function PillarsSection() {
  return (
    <section className="content-shell section-block">
      <SectionHeading eyebrow="AREAS OF PRACTICE" title="Where I spend my time." />
      <div className="practice-grid">
        {pillars.map((pillar) => (
          <article key={pillar.title} className="practice-item">
            <h3 className="practice-title">{pillar.title}</h3>
            <p className="practice-copy">{pillar.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
