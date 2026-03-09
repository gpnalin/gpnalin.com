import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { BlogCard } from "@/components/blog/BlogCard";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Technical articles on Magento, PHP, e-commerce, and web development.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="mx-auto max-w-4xl px-6 py-20">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
          <span className="font-mono text-accent-cyan">// </span>Blog
        </h1>
        <div className="mt-2 h-px w-16 bg-accent-cyan" />
        <p className="mt-4 text-foreground-muted">
          Writing about Magento, PHP, e-commerce, and web development.
        </p>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-lg border border-border bg-background-surface p-12 text-center">
          <p className="font-mono text-foreground-subtle">
            No posts yet. Check back soon.
          </p>
        </div>
      ) : (
        <div className="grid gap-6">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </main>
  );
}
