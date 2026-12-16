import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Icon } from "@/components/ui/Icons";
import { BlogCard } from "@/components/blog/BlogCard";
import { getAllPosts } from "@/lib/blog";

export const metadata = {
  alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } },
};

export default function HomePage() {
  const posts = getAllPosts().slice(0, 3);
  return (
    <main className="wrap" id="main">
      <Hero />
      <About />
      <Experience />
      {posts.length > 0 && (
        <section className="spread" id="writing" aria-labelledby="writing-title">
          <div>
            <h2 id="writing-title">Writing</h2>
            <Link className="more" href="/blog">
              All articles <Icon name="right" size={16} />
            </Link>
          </div>
          <div className="posts">
            {posts.map((post) => (
              <BlogCard post={post} key={post.slug} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
