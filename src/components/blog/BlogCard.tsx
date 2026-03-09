import Link from "next/link";
import type { Post } from "@/types/blog";

export function BlogCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block rounded-lg border border-border bg-background-surface p-6 transition-colors hover:border-accent-cyan/50"
    >
      <div className="flex flex-wrap gap-2 mb-3">
        {post.frontmatter.tags.map((tag) => (
          <span
            key={tag}
            className="rounded bg-accent-purple/10 px-2 py-0.5 font-mono text-[10px] text-accent-purple"
          >
            {tag}
          </span>
        ))}
      </div>

      <h2 className="text-lg font-semibold text-foreground group-hover:text-accent-cyan transition-colors">
        {post.frontmatter.title}
      </h2>

      <p className="mt-2 text-sm text-foreground-muted line-clamp-2">
        {post.frontmatter.excerpt}
      </p>

      <div className="mt-4 flex gap-3 font-mono text-xs text-foreground-subtle">
        <span>{post.frontmatter.date}</span>
        <span>&middot;</span>
        <span>{post.readingTime} min read</span>
      </div>
    </Link>
  );
}
