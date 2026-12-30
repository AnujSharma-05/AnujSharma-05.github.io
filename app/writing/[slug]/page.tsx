import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import PostShare from "@/components/post-share";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Anuj Sharma`,
    description: post.description || undefined,
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
      <Link href="/writing" className="font-mono text-xs text-accent">
        &larr; All writing
      </Link>

      <h1 className="mt-6 text-3xl font-semibold text-foreground">{post.title}</h1>
      {post.date && (
        <time className="mt-3 block font-mono text-xs text-muted">
          {new Date(post.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
      )}

      <div className="prose-post mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />

      <div className="mt-12 border-t border-border pt-6">
        <PostShare title={post.title} slug={post.slug} />
      </div>
    </article>
  );
}
