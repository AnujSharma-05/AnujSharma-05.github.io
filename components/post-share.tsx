import { siteUrl } from "@/lib/data";

export default function PostShare({ title, slug }: { title: string; slug: string }) {
  const shareUrl = `${siteUrl}/writing/${slug}`;

  return (
    <div className="flex items-center gap-3 text-sm text-muted">
      <span>Share:</span>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="transition-colors hover:text-accent"
      >
        Twitter
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="transition-colors hover:text-accent"
      >
        LinkedIn
      </a>
    </div>
  );
}
