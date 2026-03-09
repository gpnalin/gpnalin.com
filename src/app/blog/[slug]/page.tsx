import { notFound } from "next/navigation";
import { getPostBySlug, getAllPosts } from "@/lib/blog";
import { MdxContent } from "@/components/blog/MdxContent";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE_CONFIG } from "@/lib/constants";
import Link from "next/link";

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.excerpt,
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.excerpt,
      type: "article",
      publishedTime: post.frontmatter.date,
      tags: post.frontmatter.tags,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.frontmatter.title,
    datePublished: post.frontmatter.date,
    author: { "@type": "Person", name: SITE_CONFIG.name },
    description: post.frontmatter.excerpt,
    keywords: post.frontmatter.tags.join(", "),
  };

  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <JsonLd data={articleJsonLd} />

      <Link
        href="/blog"
        className="mb-8 inline-flex items-center gap-1 font-mono text-sm text-foreground-subtle transition-colors hover:text-accent-cyan"
      >
        &larr; Back to blog
      </Link>

      <article>
        <header className="mb-10">
          <div className="mb-4 flex flex-wrap gap-2">
            {post.frontmatter.tags.map((tag) => (
              <span
                key={tag}
                className="rounded bg-accent-purple/10 px-2 py-0.5 font-mono text-[10px] text-accent-purple"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
            {post.frontmatter.title}
          </h1>
          <div className="mt-4 flex gap-3 font-mono text-sm text-foreground-subtle">
            <time dateTime={post.frontmatter.date}>
              {post.frontmatter.date}
            </time>
            <span>&middot;</span>
            <span>{post.readingTime} min read</span>
          </div>
        </header>

        <div className="prose prose-invert max-w-none">
          <MdxContent source={post.content} />
        </div>
      </article>
    </main>
  );
}
