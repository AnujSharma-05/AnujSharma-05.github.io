import SectionHeading from "./section-heading";
import { about } from "@/lib/data";

export default function AboutSection() {
  return (
    <section id="about" className="content-shell section-block">
      <div className="about-layout">
        <SectionHeading eyebrow="ABOUT" title="Start with what can go wrong." />
        <div className="about-copy">
          <p>{about.short}</p>
          <p>{about.long}</p>
        </div>
      </div>
    </section>
  );
}
