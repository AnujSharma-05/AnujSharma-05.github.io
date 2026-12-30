import SectionHeading from "./section-heading";
import { achievements } from "@/lib/data";

export default function AchievementsSection() {
  return (
    <section id="achievements" className="content-shell section-block">
      <SectionHeading eyebrow="RECOGNITION" title="A few things I'm proud of." />

      <div className="achievement-grid">
        {achievements.map((item) => (
          <article key={item.title} className="achievement">
            <h3 className="entry-title">{item.title}</h3>
            <p className="achievement-org">{item.org}</p>
            <p className="achievement-copy">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
