import Link from "next/link";
import { getAllPosts } from "@/lib/blog";

export const metadata = {
  title: "Writing | Anuj Sharma",
  description: "Notes on AI engineering, retrieval systems, and backend infrastructure.",
};

export default function WritingPage() {
  const posts = getAllPosts();

  return (
    <section className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <p className="font-mono text-xs tracking-widest text-accent">WRITING</p>
      <h1 className="mt-3 text-3xl font-semibold text-foreground">Notes & write-ups</h1>
      <p className="mt-3 text-muted">
        Longer-form notes on the engineering problems I&apos;m working through.
      </p>

      {posts.length === 0 ? (
        <p className="mt-12 text-sm text-muted">Nothing published yet — check back soon.</p>
      ) : (
        <ul className="mt-10 divide-y divide-border border-y border-border">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/writing/${post.slug}`}
                className="group flex flex-col gap-1 py-5 transition-colors sm:flex-row sm:items-baseline sm:justify-between"
              >
                <span className="text-base font-medium text-foreground transition-colors group-hover:text-accent">
                  {post.title}
                </span>
                {post.date && (
                  <time className="font-mono text-xs text-muted">
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                )}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
