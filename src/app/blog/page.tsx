import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { BLOG_POSTS } from "@/lib/blog-posts";

export const metadata: Metadata = pageMeta({
  title: "Blog",
  description: "Notes from Inferaform on building Leadflow and running outreach that actually gets replies.",
  path: "/blog",
});

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export default function BlogIndexPage() {
  return (
    <div className="mk-section">
      <div className="mk-container">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mk-eyebrow">
            <span className="mk-eyebrow-dot" aria-hidden />
            From Inferaform
          </span>
          <h1 className="mk-display mt-4 text-4xl font-semibold text-[var(--ink)] sm:text-5xl">
            The Leadflow blog
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-soft)]">
            Notes on building Leadflow, running outreach that gets replies, and what we&rsquo;re
            learning from the private beta.
          </p>
        </div>

        <div className="mx-auto mt-16 flex max-w-3xl flex-col gap-5">
          {BLOG_POSTS.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="mk-card group flex flex-col gap-3 p-6 sm:p-8">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
                <span className="mk-chip">{post.category}</span>
                <span>{formatDate(post.date)}</span>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="mk-display text-2xl font-semibold text-[var(--ink)]">{post.title}</h2>
              <p className="text-sm leading-relaxed text-[var(--muted)]">{post.excerpt}</p>
              <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[var(--signal-deep)]">
                Read post
                <ArrowRightIcon width={14} height={14} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
