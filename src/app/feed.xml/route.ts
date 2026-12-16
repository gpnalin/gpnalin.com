import { getAllPosts } from "@/lib/blog";
import { SITE_CONFIG } from "@/lib/constants";

export const dynamic = "force-static";

function escapeXml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function GET() {
  const entries = getAllPosts().map(({ frontmatter, slug }) => {
    const url = `${SITE_CONFIG.url}/blog/${encodeURIComponent(slug)}`;
    return `<item>
      <title>${escapeXml(frontmatter.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(frontmatter.date).toUTCString()}</pubDate>
      <description>${escapeXml(frontmatter.excerpt)}</description>
    </item>`;
  });

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
      <title>Writing by Nalin Perera</title>
      <link>${SITE_CONFIG.url}/blog</link>
      <atom:link href="${SITE_CONFIG.url}/feed.xml" rel="self" type="application/rss+xml" />
      <description>Magento, PHP and e-commerce performance.</description>
      ${entries.join("\n")}
    </channel></rss>`,
    {
      headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
    },
  );
}
