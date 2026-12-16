import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getAllPosts } from "@/lib/blog";
import { MdxContent } from "@/components/blog/MdxContent";
import { PostMeta } from "@/components/blog/BlogCard";
import { JsonLd } from "@/components/ui/JsonLd";
import { Icon } from "@/components/ui/Icons";
import { SITE_CONFIG } from "@/lib/constants";

type ArticleProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticleProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { title, excerpt, date, tags } = post.frontmatter;
  const url = `/blog/${slug}`;
  return {
    title,
    description: excerpt,
    alternates: { canonical: url },
    openGraph: {
      url,
      title,
      description: excerpt,
      type: "article",
      publishedTime: date,
      tags,
      images: [{ url: SITE_CONFIG.ogImage, width: 1200, height: 630 }],
    },
  };
}

export default async function BlogPostPage({ params }: ArticleProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { title, excerpt, tags, date } = post.frontmatter;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    datePublished: date,
    author: { "@type": "Person", name: SITE_CONFIG.name, url: SITE_CONFIG.url },
    description: excerpt,
    keywords: tags.join(", "),
    image: new URL(SITE_CONFIG.ogImage, SITE_CONFIG.url).href,
  };

  return (
    <main className="wrap reading" id="main">
      <JsonLd data={articleJsonLd} />
      <Link className="more" href="/blog">
        <Icon name="left" size={16} /> All writing
      </Link>
      <article>
        <header>
          <h1>{title.replaceAll("Magento 2", "Magento 2")}</h1>
          <div className="byline">
            <PostMeta post={post} />
            <span>{tags.join(" / ")}</span>
          </div>
        </header>
        <div className="story">
          <MdxContent source={post.content} />
        </div>
      </article>
      <Link href="/blog" className="more">
        <Icon name="left" size={16} /> All writing
      </Link>
    </main>
  );
}
