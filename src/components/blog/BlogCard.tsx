import Link from "next/link";
import type { Post } from "@/types/blog";
import { Icon } from "@/components/ui/Icons";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export function PostMeta({ post }: { post: Post }) {
  const { date } = post.frontmatter;
  return (
    <p className="post-meta">
      <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
      <span aria-hidden="true">·</span> {post.readingTime} min read
    </p>
  );
}

export function BlogCard({ post }: { post: Post }) {
  const { title, excerpt } = post.frontmatter;
  return (
    <Link className="post-link" href={`/blog/${post.slug}`}>
      <PostMeta post={post} />
      <h2>{title.replaceAll("Magento 2", "Magento 2")}</h2>
      <p className="excerpt">{excerpt}</p>
      <Icon name="upRight" size={24} />
    </Link>
  );
}
