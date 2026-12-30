import Image from "next/image";
import Link from "next/link";
import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section className="content-shell hero">
      <div className="hero-copy">
        <p className="eyebrow">{profile.eyebrow}</p>
        <h1 className="hero-title">
          {profile.tagline.lead} <em>{profile.tagline.emphasis}</em>
        </h1>
        <p className="hero-summary">{profile.summary}</p>

        <div className="hero-actions">
          <Link href="/projects" className="action-link">
            Explore projects
          </Link>
          <a href={`mailto:${profile.email}`} className="text-link">
            Get in touch
          </a>
        </div>
        <p className="hero-meta">{profile.metaLine}</p>

        <aside className="hero-proof" aria-label="Project highlight">
          <p className="hero-proof__metric">{profile.proof.metric}</p>
          <div>
            <p className="hero-proof__copy">{profile.proof.copy}</p>
            <p className="hero-proof__detail">{profile.proof.detail}</p>
            <Link href="/projects#aquasphere" className="hero-proof__link">
              AquaSphere case study ↗
            </Link>
          </div>
        </aside>
      </div>

      <figure className="hero-portrait">
        <div className="hero-portrait__frame">
          <Image
            src={profile.portrait.src}
            alt={profile.portrait.alt}
            fill
            priority
            sizes="(max-width: 680px) 100vw, (max-width: 1100px) 42vw, 34rem"
          />
        </div>
        <figcaption className="hero-portrait__caption">
          <span>{profile.portrait.caption}</span>
          <span>PDEU</span>
        </figcaption>
      </figure>
    </section>
  );
}
