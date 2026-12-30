import { profile } from "@/lib/data";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="content-shell site-footer__inner">
        <p>&copy; {new Date().getFullYear()} {profile.name}.</p>
        <div className="site-footer__links">
          <a href={`mailto:${profile.email}`}>
            Email
          </a>
          <a href={profile.links.github.href} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.links.linkedin.href} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
