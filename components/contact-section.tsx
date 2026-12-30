import SectionHeading from "./section-heading";
import { profile } from "@/lib/data";

export default function ContactSection() {
  return (
    <section id="contact" className="content-shell section-block">
      <SectionHeading
        eyebrow="CONTACT"
        title="Have a problem worth untangling?"
        description="I'm interested in thoughtful teams working on AI infrastructure, retrieval, and backend systems."
      />

      <div className="contact-block">
        <p className="contact-intro">
          The best way to reach me is by email. I&apos;m also on GitHub and LinkedIn.
        </p>
        <div className="social-links">
          <a href={`mailto:${profile.email}`} className="action-link">
            Email Anuj
          </a>
          <a href={profile.links.linkedin.href} className="text-link" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>
          <a href={profile.links.github.href} className="text-link" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
      </div>
    </section>
  );
}
