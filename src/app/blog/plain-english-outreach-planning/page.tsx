import type { Metadata } from "next";
import { BLOG_POSTS } from "@/lib/blog-posts";
import { pageMeta, blogPosting, ldJson } from "@/lib/seo";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

const post = BLOG_POSTS.find((p) => p.slug === "plain-english-outreach-planning")!;

export const metadata: Metadata = pageMeta({
  title: "Why we designed Leadflow around a chat, not a query builder",
  description:
    "Filter builders optimize for people who already know exactly what they want. Here's why Leadflow starts with a conversation instead.",
  path: "/blog/plain-english-outreach-planning",
  article: { publishedTime: post.date },
});

export default function PostPage() {
  return (
    <article className="mk-section">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={ldJson(blogPosting({ title: post.title, description: String(metadata.description), slug: post.slug, date: post.date }))}
      />
      <div className="mk-container">
        <div className="mx-auto max-w-2xl">
          <Link href="/blog" className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--signal-deep)]">
            <span className="rotate-180 inline-flex">
              <ArrowRightIcon width={14} height={14} />
            </span>
            Back to blog
          </Link>

          <div className="mt-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">
            <span className="mk-chip">Product</span>
            <span>July 14, 2026</span>
            <span>·</span>
            <span>5 min read</span>
          </div>

          <h1 className="mk-display mt-4 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
            Why we designed Leadflow around a chat, not a query builder
          </h1>

          <div className="mt-8 flex flex-col gap-5 text-base leading-relaxed text-[var(--ink-soft)]">
            <p>
              Most lead databases give you the same starting point: a filter panel. Job title,
              company size, industry, location, technology stack. It&rsquo;s a powerful interface —
              if you already know exactly what you&rsquo;re looking for.
            </p>
            <p>
              The problem is that most outreach doesn&rsquo;t start there. It starts with something
              much fuzzier: &ldquo;I want to reach seed-stage founders who might need this,&rdquo; or
              &ldquo;let&rsquo;s find ops leaders at mid-market logistics companies.&rdquo; Translating
              that into the right combination of filters is its own skill — one most people
              re-learn every time they open the tool.
            </p>
            <p>
              So Leadflow starts with a conversation instead. You describe who you&rsquo;re trying to
              reach in plain English, and Leadflow drafts an Apollo search from that brief — titles,
              company signals, and exclusions included. You see the draft, adjust anything that looks
              off, and only then does it run.
            </p>
            <h2 className="mk-display mt-4 text-2xl font-semibold text-[var(--ink)]">
              A human approval, every time
            </h2>
            <p>
              This isn&rsquo;t about removing control — it&rsquo;s about moving the tedious part
              (translating intent into filters) to the machine, while keeping the judgment call
              (is this actually who I want to reach?) with you. The same pattern carries through the
              rest of Leadflow: the sequence gets drafted, then approved; the reply gets categorized,
              then reviewed if it&rsquo;s worth a human look.
            </p>
            <p>
              We think that&rsquo;s the right split for outreach tools generally — automate the
              busywork, keep a human in the loop wherever judgment actually matters. It&rsquo;s also
              why Leadflow&rsquo;s plan-then-approve step exists at all: nothing sends until someone
              says so.
            </p>
          </div>

          <div className="mk-card mt-14 flex flex-col items-center gap-4 p-8 text-center">
            <h3 className="mk-display text-xl font-semibold text-[var(--ink)]">
              Want to try this on your own list?
            </h3>
            <Link href="/contact" className="mk-btn mk-btn-primary">
              Join the waitlist
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
