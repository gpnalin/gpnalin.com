import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { BlogCard } from "@/components/blog/BlogCard";
import { SITE_CONFIG } from "@/lib/constants";
import { Icon } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Writing",
  description: "Technical articles on Magento, PHP and e-commerce performance.",
  openGraph: { url: "/blog", type: "website", images: [SITE_CONFIG.ogImage] },
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/feed.xml" } },
};

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <main id="main" className="wrap archive">
      <div>
        <h1>
          Writing<span>.</span>
        </h1>
        <a className="more" href="/feed.xml">
          RSS feed <Icon name="upRight" size={15} />
        </a>
      </div>
      <div className="posts">
        {posts.length ? (
          posts.map((post) => <BlogCard key={post.slug} post={post} />)
        ) : (
          <p>No articles published yet.</p>
        )}
      </div>
    </main>
  );
}
