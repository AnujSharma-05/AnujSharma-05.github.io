import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section className="content-shell hero">
      <div>
        <p className="eyebrow">{profile.eyebrow}</p>
        <h1 className="hero-title">
          {profile.tagline.lead} <em>{profile.tagline.emphasis}</em>
        </h1>
        <p className="hero-summary">{profile.summary}</p>

        <div className="hero-actions">
          <a href="#projects" className="action-link">
            Selected work
          </a>
          <a href={`mailto:${profile.email}`} className="text-link">
            Get in touch
          </a>
        </div>
        <p className="hero-meta">{profile.metaLine}</p>
      </div>

      <aside className="hero-note" aria-label="Project highlight">
        <p className="hero-note__label">FloatChat · Smart India Hackathon 2025</p>
        <p className="hero-note__metric">{profile.proof.metric}</p>
        <p className="hero-note__copy">{profile.proof.copy}</p>
        <div className="hero-note__rule" />
        <p className="hero-note__detail">{profile.proof.detail}</p>
      </aside>
    </section>
  );
}
