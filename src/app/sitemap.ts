import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/blog-posts";

const STATIC_ROUTES = ["/", "/features", "/pricing", "/about", "/contact", "/privacy", "/terms", "/blog"];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://leadflow.inferaform.com";

  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
  }));

  const postEntries = BLOG_POSTS.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  return [...staticEntries, ...postEntries];
}
